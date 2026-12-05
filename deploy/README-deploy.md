# Deploying NoChakkar.com on the aaPanel VPS

Everything lives in **`/www/wwwroot/nochakkar.com`** and uses only the **`nochakkar`** MariaDB database.
Nothing here touches `/www/wwwroot/fczserver`, `friendchatzone.com`, or any other database.

## 1. Upload the project

Upload the contents of the `NoChakkar_pk` folder to `/www/wwwroot/nochakkar.com`
(aaPanel → Files → upload a zip → Extract). **Leave out** `node_modules/` and `.next/` if present.

**No `.env` needed up front:** on the first run, `deploy.sh` asks for the MariaDB password and the
first admin password, writes `.env` (permissions 600), and generates `AUTH_SECRET` and
`IP_HASH_SECRET` (64 random hex characters each) on the server. If you'd rather create it yourself,
copy `.env.example` to `.env` and fill it in; the script keeps whatever is there.

## 2. Run the deploy script

aaPanel → Terminal (or SSH):

```bash
cd /www/wwwroot/nochakkar.com
bash deploy/deploy.sh
```

It will:

1. Refuse to run outside `/www/wwwroot/nochakkar.com`, or against any database except `nochakkar`.
2. Set the `nochakkar` database to `utf8mb4` / `utf8mb4_unicode_ci` (needed for Urdu).
3. Pick port **3000**, or **3005** if 3000 is taken by something else, and save it to `.env`
   (later runs keep the same port, so the Nginx proxy never needs changing).
4. `npm ci` → `prisma db push` → `prisma db seed` → type-check → lint → `npm run build`.
5. Start the app with PM2 as **`nochakkar`** on `127.0.0.1:<port>` (not reachable from outside).
6. Smoke-test `/`, all four guides, `/search-index.json`, `/admin` and the admin login.

The script prints the port it used. Run it again for every update; it's safe to repeat
(the seed never overwrites the admin password or community data).

## 3. Point the domain at it (once)

aaPanel → Website → **nochakkar.com** → Reverse proxy → Target URL `http://127.0.0.1:<port>`.
Or paste `deploy/nginx-nochakkar.conf` into the site's Nginx config (change the port if needed).

**Cloudflare:** SSL/TLS mode **Full (strict)**, with a Cloudflare Origin Certificate or
Let's Encrypt installed on the aaPanel site. Add `www` as a proxied CNAME; the app redirects
`www.nochakkar.com` → `nochakkar.com`.

## 4. After the first login

- Remove `SEED_ADMIN_PASSWORD` from `.env` (it's only needed to create the account).
- To reset a forgotten admin password: put a new `SEED_ADMIN_PASSWORD` in `.env`, set
  `SEED_ADMIN_RESET_PASSWORD="true"`, run `npx prisma db seed`, then set it back to `"false"`.
  This also signs out every existing session.

## Survive reboots

Run once as root: `pm2 startup` (follow the command it prints), then `pm2 save`.
If you use aaPanel's **PM2 Manager** plugin instead, it handles this for you.

## Everyday commands

```bash
pm2 logs nochakkar --lines 100   # logs
pm2 restart nochakkar            # restart
pm2 status                       # all PM2 apps (others are left alone)
```
