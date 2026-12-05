import Link from "next/link";
import { Logo } from "@/components/Icon";
import { S } from "@/components/T";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
        <Link href="/" className="tap flex items-center gap-2 rounded-md" aria-label="NoChakkar.com home">
          <Logo size={28} />
          <span className="flex flex-col leading-tight">
            <span className="text-[17px] font-bold tracking-tight text-ink" lang="en" dir="ltr">
              NoChakkar<span className="text-civic">.com</span>
            </span>
            <span className="hidden text-xs text-muted sm:block">
              <S k="tagline" />
            </span>
          </span>
        </Link>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
