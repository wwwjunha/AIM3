"use client";

import { useEffect, useState } from "react";
import { AdminSettings } from "@/types/admin";

type AdminSettingsTabProps = {
  settings: AdminSettings;
  onSave: (settings: AdminSettings) => void;
};

export function AdminSettingsTab({ settings, onSave }: AdminSettingsTabProps) {
  const [form, setForm] = useState(settings);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const updateField = <K extends keyof AdminSettings>(key: K, value: AdminSettings[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSave(form);
    setMessage("설정이 저장되었습니다.");
  };

  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.24)]">
      <p className="text-sm uppercase tracking-[0.35em] text-goldsoft/70">Settings</p>
      <h3 className="mt-2 text-2xl font-semibold text-white">운영 설정</h3>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="block"><span className="mb-2 block text-sm text-white/65">서비스 이름</span><input value={form.serviceName} onChange={(event) => updateField("serviceName", event.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white" /></label>
        <label className="block"><span className="mb-2 block text-sm text-white/65">기본 학생 이름</span><input value={form.defaultStudentName} onChange={(event) => updateField("defaultStudentName", event.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white" /></label>
        <label className="block"><span className="mb-2 block text-sm text-white/65">실험 완료 기본 XP</span><input type="number" value={form.defaultExperimentXp} onChange={(event) => updateField("defaultExperimentXp", Number(event.target.value))} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white" /></label>
        <label className="block"><span className="mb-2 block text-sm text-white/65">실험 완료 기본 코인</span><input type="number" value={form.defaultExperimentCoins} onChange={(event) => updateField("defaultExperimentCoins", Number(event.target.value))} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white" /></label>
        <label className="block"><span className="mb-2 block text-sm text-white/65">첫 완료 보너스 코인</span><input type="number" value={form.firstCompletionBonusCoins} onChange={(event) => updateField("firstCompletionBonusCoins", Number(event.target.value))} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white" /></label>
        <label className="block"><span className="mb-2 block text-sm text-white/65">레벨업 공식</span><input value={form.levelFormula} onChange={(event) => updateField("levelFormula", event.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white" /></label>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm text-white/76">
          관리자 모드 표시 여부
          <input type="checkbox" checked={form.showAdminBanner} onChange={(event) => updateField("showAdminBanner", event.target.checked)} className="h-4 w-4" />
        </label>
        <label className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm text-white/76">
          mock 데이터 사용 여부
          <input type="checkbox" checked={form.useMockData} onChange={(event) => updateField("useMockData", event.target.checked)} className="h-4 w-4" />
        </label>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button onClick={handleSave} className="gold-button rounded-2xl px-5 py-4 text-base font-bold">저장</button>
        {message ? <div className="rounded-2xl border border-slategold/20 bg-slategold/10 px-4 py-3 text-sm text-white/80">{message}</div> : null}
      </div>
    </section>
  );
}
