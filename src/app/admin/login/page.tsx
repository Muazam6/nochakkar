import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Icon";
import { getCurrentAdmin } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const safeNext = (next?: string) => (next && /^\/admin(\/[a-z0-9/_-]*)?$/i.test(next) ? next : "/admin");

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  if (await getCurrentAdmin()) redirect(safeNext(next));

  return (
    <div className="flex min-h-dvh items-center justify-center bg-canvas px-4 py-10" lang="en" dir="ltr">
      <div className="card w-full max-w-sm p-6">
        <div className="mb-5 flex items-center gap-2">
          <Logo size={28} />
          <span className="font-bold text-ink">
            NoChakkar<span className="text-civic">.com</span> admin
          </span>
        </div>
        <LoginForm next={safeNext(next)} />
      </div>
    </div>
  );
}
