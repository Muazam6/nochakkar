import Link from "next/link";
import { S } from "@/components/T";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <p className="num text-sm font-semibold text-muted">404</p>
      <h1 className="mt-2 text-2xl font-bold text-ink">
        <S k="notFoundTitle" />
      </h1>
      <p className="mt-2 text-muted">
        <S k="notFoundBody" />
      </p>
      <Link href="/?focus=search" className="btn btn-primary mt-6">
        <S k="backHome" />
      </Link>
    </div>
  );
}
