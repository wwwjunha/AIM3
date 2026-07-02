import Link from "next/link";

export default function AuthCodeErrorPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 text-center">
      <div className="glass-panel w-full rounded-[2rem] p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Auth Error</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">로그인 처리 중 문제가 발생했습니다.</h1>
        <p className="mt-4 text-sm leading-6 text-white/70">
          잠시 후 다시 시도해 주세요. Supabase의 Google provider 설정과 redirect URL도 함께 확인해 보시면 좋습니다.
        </p>
        <Link
          href="/"
          className="gold-button mt-6 inline-flex rounded-2xl px-5 py-3 text-sm font-bold"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </main>
  );
}
