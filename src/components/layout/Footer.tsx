import Link from "next/link";
import { Icon } from "@/components/Icon";
import { S } from "@/components/T";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="mx-auto max-w-5xl space-y-5 px-4 py-8 text-sm text-muted">
        <p className="flex items-start gap-2 rounded-md border border-amber/30 bg-amber-tint p-3 text-ink">
          <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-amber" />
          <span>
            <S k="footerNoBribe" />
          </span>
        </p>
        <p>
          <S k="footerDisclaimer" />
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
          <Link href="/" className="tap inline-flex items-center font-medium text-ink underline-offset-4 hover:underline">
            <S k="footerHome" />
          </Link>
          <Link href="/#request" className="tap inline-flex items-center font-medium text-ink underline-offset-4 hover:underline">
            <S k="footerRequest" />
          </Link>
          <Link href="/offline" className="tap inline-flex items-center font-medium text-ink underline-offset-4 hover:underline">
            <S k="footerOffline" />
          </Link>
        </nav>
        <p className="text-xs text-subtle" lang="en" dir="ltr">
          © {new Date().getFullYear()} NoChakkar.com
        </p>
      </div>
    </footer>
  );
}
