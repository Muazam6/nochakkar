#!/usr/bin/env bash
# NoChakkar.com: one-shot deploy for the aaPanel VPS.
#
#   cd /www/wwwroot/nochakkar.com && bash deploy/deploy.sh
#
# Safe by design:
#   - Refuses to run anywhere except /www/wwwroot/nochakkar.com.
#   - Only ever connects to the `nochakkar` database.
#   - Only starts/reloads the PM2 app named "nochakkar".
#   - Never reads or writes /www/wwwroot/fczserver or friendchatzone.com.
set -Eeuo pipefail

APP_DIR="/www/wwwroot/nochakkar"
APP_NAME="nochakkar"
DB_NAME="nochakkar"

say()  { printf '\n\033[1;32m==> %s\033[0m\n' "$*"; }
warn() { printf '\033[1;33m!!  %s\033[0m\n' "$*"; }
die()  { printf '\033[1;31mXX  %s\033[0m\n' "$*" >&2; exit 1; }

# ── 0. Isolation checks ─────────────────────────────────────────────────────
cd "$(dirname "$0")/.."
[ "$(pwd -P)" = "$APP_DIR" ] || die "Run this from $APP_DIR (currently in $(pwd -P))."
[ -f package.json ] && grep -q '"name": "nochakkar"' package.json || die "package.json here is not the NoChakkar project."
mkdir -p logs

# Remove leftovers from the old Supabase/PostgreSQL version (inside this folder only).
rm -rf "$APP_DIR/src/lib/supabase" "$APP_DIR/prisma/sql"

# ── 1. Tools ────────────────────────────────────────────────────────────────
command -v node >/dev/null || die "Node.js not found. Install Node 20 or 22 in aaPanel → App Store → Node.js version manager."
NODE_MAJOR=$(node -p 'process.versions.node.split(".")[0]')
[ "$NODE_MAJOR" -ge 20 ] || die "Node $NODE_MAJOR is too old: need Node 20.9+ (22 recommended)."
command -v npm >/dev/null || die "npm not found."
command -v openssl >/dev/null || die "openssl not found."
say "Node $(node -v), npm $(npm -v)"

# ── 2. .env: create on first run, then secrets and database guard ──────────
if [ ! -f .env ]; then
  say "No .env yet. Creating it (passwords are typed here and stay on this server)"
  read -r -p "MariaDB user [nochakkar]: " IN_DB_USER; IN_DB_USER="${IN_DB_USER:-nochakkar}"
  read -r -s -p "MariaDB password for '$IN_DB_USER': " IN_DB_PASS; echo
  read -r -p "Admin email [admin@nochakkar.com]: " IN_ADMIN; IN_ADMIN="${IN_ADMIN:-admin@nochakkar.com}"
  while :; do
    read -r -s -p "First admin password (12+ characters, no \" or \$): " IN_ADMIN_PASS; echo
    case "$IN_ADMIN_PASS" in *\"*|*\$*) warn "Please avoid \" and \$ characters."; continue;; esac
    [ "${#IN_ADMIN_PASS}" -ge 12 ] && break
    warn "Too short."
  done
  ENC_USER=$(node -e 'console.log(encodeURIComponent(process.argv[1]))' "$IN_DB_USER")
  ENC_PASS=$(node -e 'console.log(encodeURIComponent(process.argv[1]))' "$IN_DB_PASS")
  ( umask 077; cat > .env <<ENV
# NoChakkar.com production environment (created by deploy.sh). Keep private.
DATABASE_URL="mysql://$ENC_USER:$ENC_PASS@127.0.0.1:3306/$DB_NAME"
NEXT_PUBLIC_SITE_URL="https://nochakkar.com"
PORT="3000"
AUTH_SECRET=""
IP_HASH_SECRET=""
SEED_ADMIN_EMAIL="$IN_ADMIN"
SEED_ADMIN_PASSWORD="$IN_ADMIN_PASS"
SEED_ADMIN_RESET_PASSWORD="false"
ENV
  )
  unset IN_DB_PASS IN_ADMIN_PASS ENC_PASS
fi
chmod 600 .env

envget() { grep -E "^\s*$1\s*=" .env | tail -1 | sed -E "s/^\s*$1\s*=\s*//; s/^\"(.*)\"\s*$/\1/; s/^'(.*)'\s*$/\1/"; }
envset() {
  local key="$1" val="$2"
  if grep -qE "^\s*$key\s*=" .env; then
    sed -i -E "s|^\s*$key\s*=.*|$key=\"$val\"|" .env
  else
    printf '%s="%s"\n' "$key" "$val" >> .env
  fi
}

for KEY in AUTH_SECRET IP_HASH_SECRET; do
  CUR="$(envget "$KEY" || true)"
  if [ "${#CUR}" -lt 32 ]; then
    envset "$KEY" "$(openssl rand -hex 32)"
    say "Generated $KEY (64 hex chars)"
  fi
done

DATABASE_URL="$(envget DATABASE_URL)"
[ -n "$DATABASE_URL" ] || die "DATABASE_URL missing in .env"
# Parse the URL with Node (handles special characters safely).
read -r DB_USER DB_HOST DB_PORT DB_DB < <(node -e '
  const u = new URL(process.argv[1]);
  console.log(decodeURIComponent(u.username), u.hostname, u.port || "3306", u.pathname.replace(/^\//, ""));
' "$DATABASE_URL")
DB_PASS="$(node -e 'console.log(decodeURIComponent(new URL(process.argv[1]).password))' "$DATABASE_URL")"
[ "$DB_DB" = "$DB_NAME" ] || die "DATABASE_URL points at database '$DB_DB'. This script only works with '$DB_NAME'."
case "$DATABASE_URL" in mysql://*) ;; *) die "DATABASE_URL must start with mysql://";; esac

# ── 3. Database: utf8mb4 so Urdu text is stored correctly ───────────────────
MYSQL_BIN="$(command -v mariadb || command -v mysql || true)"
if [ -n "$MYSQL_BIN" ]; then
  say "Checking MariaDB connection and setting utf8mb4 on \`$DB_NAME\` only"
  MYSQL_PWD="$DB_PASS" "$MYSQL_BIN" -h "$DB_HOST" -P "$DB_PORT" -u "$DB_USER" "$DB_NAME" -e \
    "ALTER DATABASE \`$DB_NAME\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci; SELECT VERSION() AS mariadb_version, @@character_set_database AS charset;" \
    || die "Could not connect to MariaDB as $DB_USER@$DB_HOST/$DB_NAME. Check DATABASE_URL."
else
  warn "mariadb/mysql client not found; skipping charset check. Make sure the database uses utf8mb4."
fi

# ── 4. Port: keep the saved one if free, else 3000, else 3005 ──────────────
port_busy() { ss -ltnH "sport = :$1" 2>/dev/null | grep -q .; }
PM2_BIN="$(command -v pm2 || true)"
if [ -n "$PM2_BIN" ] && "$PM2_BIN" describe "$APP_NAME" >/dev/null 2>&1; then
  say "Stopping the existing $APP_NAME PM2 process to free its port"
  "$PM2_BIN" stop "$APP_NAME" >/dev/null || true
  sleep 1
fi
# Prefer the port saved by a previous deploy, so the Nginx proxy target stays the same.
SAVED_PORT="$(envget PORT || true)"
PORT=""
for CANDIDATE in $SAVED_PORT 3000 3005; do
  if ! port_busy "$CANDIDATE"; then PORT="$CANDIDATE"; break; fi
  warn "Port $CANDIDATE is in use by another program; not touching it."
done
[ -n "$PORT" ] || die "Ports 3000 and 3005 are both busy. Set PORT in .env to a free port and edit this script."
envset PORT "$PORT"
say "Using port $PORT (127.0.0.1 only)"

# ── 5. Install, database schema, seed, checks, build ────────────────────────
say "Installing dependencies"
if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi

say "Generating Prisma client and syncing schema to MariaDB"
npx prisma validate
npx prisma generate
npx prisma db push --skip-generate

say "Seeding cities, categories, offices, guides and the admin account"
npx prisma db seed

say "Type-check and lint"
npm run typecheck
npm run lint

say "Building (production)"
# Drop cached DB query results from the previous build so new/changed guides
# show up immediately instead of after the 1-hour revalidate window.
rm -rf .next/cache/fetch-cache
npm run build

# ── 6. Start with PM2 ───────────────────────────────────────────────────────
if [ -z "$PM2_BIN" ]; then
  say "Installing PM2 (process manager)"
  npm install -g pm2 --no-audit --no-fund
  PM2_BIN="$(command -v pm2)"
fi
"$PM2_BIN" startOrReload ecosystem.config.cjs --only "$APP_NAME" --update-env
"$PM2_BIN" save >/dev/null

# ── 7. Smoke tests ──────────────────────────────────────────────────────────
say "Smoke tests on http://127.0.0.1:$PORT"
for i in $(seq 1 30); do curl -fsS -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 1; done
check() {
  local path="$1" want="$2"
  local code; code=$(curl -s -o /dev/null -w '%{http_code}' -H "Host: nochakkar.com" "http://127.0.0.1:$PORT$path")
  if [ "$code" = "$want" ]; then echo "  OK   $code $path"; else echo "  FAIL $code $path (expected $want)"; FAILED=1; fi
}
FAILED=0
check / 200
check /guide/national/passport-renewal 200
check /guide/islamabad/vehicle-ownership-transfer 200
check /guide/lahore/police-character-certificate 200
check /guide/karachi/domicile-prc-certificate 200
check /search-index.json 200
check /admin/login 200
check /admin 307

ADMIN_EMAIL="$(envget SEED_ADMIN_EMAIL || true)"
ADMIN_PASS="$(envget SEED_ADMIN_PASSWORD || true)"
if [ -n "$ADMIN_EMAIL" ] && [ -n "$ADMIN_PASS" ]; then
  BODY=$(node -e 'console.log(JSON.stringify({email: process.argv[1], password: process.argv[2]}))' "$ADMIN_EMAIL" "$ADMIN_PASS")
  CODE=$(curl -s -o /dev/null -w '%{http_code}' -X POST "http://127.0.0.1:$PORT/api/admin/login" \
    -H "Host: nochakkar.com" -H "Origin: https://nochakkar.com" -H "Content-Type: application/json" --data "$BODY")
  if [ "$CODE" = "200" ]; then echo "  OK   200 admin login ($ADMIN_EMAIL)"; else echo "  FAIL $CODE admin login"; FAILED=1; fi
fi

echo
if [ "$FAILED" = "0" ]; then
  say "Deployed. NoChakkar is running on 127.0.0.1:$PORT"
else
  warn "Some checks failed. See: pm2 logs $APP_NAME --lines 100"
fi
cat <<MSG

Next (once):
  1. aaPanel → Website → nochakkar.com → Reverse proxy → target http://127.0.0.1:$PORT
     (or paste deploy/nginx-nochakkar.conf into the site's Nginx config).
  2. After the first successful login, remove SEED_ADMIN_PASSWORD from .env.
  3. Logs: pm2 logs $APP_NAME     Restart: pm2 restart $APP_NAME
MSG
exit "$FAILED"
