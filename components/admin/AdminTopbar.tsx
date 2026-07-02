"use client";

type AdminTopbarProps = {
  title: string;
  subtitle: string;
};

export function AdminTopbar({ title, subtitle }: AdminTopbarProps) {
  return (
    <div className="rounded-[2rem] border border-slategold/15 bg-[radial-gradient(circle_at_top,rgba(205,163,73,0.18),transparent_40%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/72">Operator Dashboard</p>
          <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-white/70">{subtitle}</p>
        </div>
        <div className="rounded-2xl border border-slategold/20 bg-black/20 px-4 py-3 text-sm text-white/75">
          현재는 MVP 관리자 모드입니다. 실제 배포 전에는 관리자 인증이 필요합니다.
        </div>
      </div>
    </div>
  );
}
