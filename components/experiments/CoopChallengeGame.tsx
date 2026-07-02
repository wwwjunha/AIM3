"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { claimCustomReward } from "@/lib/player-progress";

type RoleId = "leader" | "materials" | "temperature" | "analyst";

const roles: Array<{ id: RoleId; title: string; description: string }> = [
  { id: "leader", title: "실험 책임자", description: "실험 시작과 단계 진행, 최종 실행을 관리합니다." },
  { id: "materials", title: "재료 담당자", description: "산소 생산 재료와 촉매, 재료량을 조절합니다." },
  { id: "temperature", title: "온도 담당자", description: "반응 온도와 안정성을 함께 관리합니다." },
  { id: "analyst", title: "데이터 분석가", description: "산소량과 위험도를 확인하고 최종 판단을 돕습니다." },
];

const COOP_LOG_KEY = "ai-virtual-science-lab-coop-logs";

function saveCoopRecord(summary: Record<string, unknown>) {
  if (typeof window === "undefined") {
    return false;
  }

  const stored = JSON.parse(window.localStorage.getItem(COOP_LOG_KEY) ?? "[]") as Array<Record<string, unknown>>;
  window.localStorage.setItem(
    COOP_LOG_KEY,
    JSON.stringify([{ id: `coop-${Date.now()}`, savedAt: new Date().toISOString(), ...summary }, ...stored]),
  );
  return true;
}

export function CoopChallengeGame() {
  const [activeRole, setActiveRole] = useState<RoleId>("leader");
  const [oxygenSource, setOxygenSource] = useState("과산화수소");
  const [materialAmount, setMaterialAmount] = useState(60);
  const [temperature, setTemperature] = useState(45);
  const [catalyst, setCatalyst] = useState(true);
  const [riskControl, setRiskControl] = useState(55);
  const [roleActions, setRoleActions] = useState<RoleId[]>([]);
  const [logs, setLogs] = useState<string[]>(["팀 브리핑 완료", "공동 미션 준비 중"]);
  const [submitted, setSubmitted] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [score, setScore] = useState(0);

  const oxygenAmount = useMemo(() => {
    const base = oxygenSource === "과산화수소" ? 42 : oxygenSource === "물" ? 24 : 34;
    const catalystBoost = catalyst ? 18 : 0;
    const tempBoost = temperature >= 50 ? 18 : temperature >= 35 ? 10 : 4;
    return Math.min(100, base + Math.round(materialAmount * 0.35) + catalystBoost + tempBoost);
  }, [catalyst, materialAmount, oxygenSource, temperature]);

  const riskLevel = useMemo(() => {
    const baseRisk = temperature > 70 ? 72 : temperature > 55 ? 58 : 38;
    const amountRisk = materialAmount > 80 ? 18 : materialAmount > 60 ? 10 : 4;
    const catalystRisk = catalyst ? 9 : 0;
    return Math.max(10, Math.min(100, baseRisk + amountRisk + catalystRisk - Math.round(riskControl * 0.35)));
  }, [catalyst, materialAmount, riskControl, temperature]);

  const progress = Math.min(100, roleActions.length * 20 + (submitted ? 20 : 0));
  const success = submitted && oxygenAmount >= 80 && riskLevel < 70 && roleActions.length === roles.length;

  const appendLog = (message: string) => {
    setLogs((prev) => [message, ...prev].slice(0, 8));
  };

  const markRoleAction = (roleId: RoleId, message: string) => {
    if (!roleActions.includes(roleId)) {
      setRoleActions((prev) => [...prev, roleId]);
      setScore((prev) => prev + 10);
    }
    appendLog(message);
  };

  const handleLeaderAction = () => {
    markRoleAction("leader", "실험 책임자가 전체 단계와 최종 실행 준비를 확인했습니다.");
  };

  const handleMaterialAction = () => {
    markRoleAction("materials", `재료 담당자가 ${oxygenSource}, 재료량 ${materialAmount}, 촉매 ${catalyst ? "사용" : "미사용"}으로 설정했습니다.`);
  };

  const handleTemperatureAction = () => {
    markRoleAction("temperature", `온도 담당자가 반응 온도를 ${temperature}°C로 조절했습니다.`);
  };

  const handleAnalystAction = () => {
    markRoleAction("analyst", `데이터 분석가가 산소량 ${oxygenAmount}, 위험도 ${riskLevel}를 분석했습니다.`);
  };

  const handleFinalSubmit = () => {
    const willSucceed = oxygenAmount >= 80 && riskLevel < 70 && roleActions.length === roles.length;
    setSubmitted(true);
    appendLog(willSucceed ? "공동 미션 성공: 목표 산소량을 달성했습니다." : "공동 미션 재도전 필요: 조건을 다시 조절해 보세요.");
    setScore((prev) => prev + (willSucceed ? 30 : 5));

    if (willSucceed) {
      claimCustomReward({
        rewardId: `coop-success-${oxygenAmount}-${riskLevel}-${roleActions.length}`,
        sourceTitle: "협동 실험 챌린지 성공",
        xpGained: 110,
        coinsGained: 110,
        badge: "협동 실험 리더",
        firstClearKey: "cooperative-challenge-clear",
      });
    }
  };

  const handleSave = () => {
    const ok = saveCoopRecord({
      oxygenAmount,
      riskLevel,
      success,
      activeRole,
      score,
    });
    if (ok) {
      setSaveMessage("협동 실험 기록을 저장했습니다.");
    }
  };

  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link href="/experiments" className="text-sm font-semibold text-goldsoft hover:text-goldsoft/85">
              실험 목록으로
            </Link>
            <p className="mt-4 text-sm uppercase tracking-[0.35em] text-goldsoft/70">Cooperative Game</p>
            <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">협동 실험 챌린지</h1>
            <p className="mt-3 max-w-3xl text-white/70">
              여러 역할을 번갈아 맡아 조건을 조절하고, 제한 시간 안에 목표 산소량을 만들어 내는 협동형 실험 게임입니다.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">현재 역할 {roles.find((role) => role.id === activeRole)?.title}</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">진행률 {progress}%</div>
            <div className="rounded-2xl border border-slategold/20 bg-slategold/10 px-4 py-3 text-sm font-semibold text-goldsoft">점수 {score}</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">기록된 역할 {roleActions.length}/4</div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <section className="glass-panel rounded-3xl p-6 shadow-panel">
              <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Role Cards</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">참여 역할</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {roles.map((role) => {
                  const active = activeRole === role.id;
                  const used = roleActions.includes(role.id);
                  return (
                    <button
                      key={role.id}
                      onClick={() => setActiveRole(role.id)}
                      className={`rounded-3xl border p-5 text-left transition ${
                        active
                          ? "border-slategold bg-slategold/10"
                          : "border-white/10 bg-white/5 hover:border-slategold/20"
                      }`}
                    >
                      <p className="text-lg font-semibold text-white">{role.title}</p>
                      <p className="mt-2 text-sm text-white/68">{role.description}</p>
                      <p className="mt-3 text-xs font-semibold text-goldsoft">{used ? "역할 수행 완료" : "수행 대기"}</p>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="glass-panel rounded-3xl p-6 shadow-panel">
              <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Mission Goal</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">공동 목표</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
                  <p className="text-sm text-white/55">목표 산소량</p>
                  <p className="mt-2 text-3xl font-semibold text-goldsoft">80 이상</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
                  <p className="text-sm text-white/55">허용 위험도</p>
                  <p className="mt-2 text-3xl font-semibold text-white">70 미만</p>
                </div>
              </div>

              <div className="mt-5 rounded-3xl border border-white/10 bg-black/25 p-5">
                <p className="text-sm text-white/55">실험 로그</p>
                <div className="mt-3 space-y-2 text-sm text-white/78">
                  {logs.map((log) => (
                    <div key={log} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3">
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="glass-panel rounded-3xl p-6 shadow-panel">
              <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Role Controls</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">{roles.find((role) => role.id === activeRole)?.title}</h2>

              <div className="mt-5 space-y-5">
                <label className="block">
                  <span className="mb-2 block text-sm text-white/70">산소 생산 재료</span>
                  <select
                    value={oxygenSource}
                    onChange={(event) => setOxygenSource(event.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                  >
                    <option value="과산화수소">과산화수소</option>
                    <option value="물">물</option>
                    <option value="산소 발생 용액">산소 발생 용액</option>
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-white/70">재료량: {materialAmount}</span>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={materialAmount}
                    onChange={(event) => setMaterialAmount(Number(event.target.value))}
                    className="w-full accent-[#cda349]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-white/70">반응 온도: {temperature}°C</span>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={temperature}
                    onChange={(event) => setTemperature(Number(event.target.value))}
                    className="w-full accent-[#cda349]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm text-white/70">안전 조절 수치: {riskControl}</span>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={riskControl}
                    onChange={(event) => setRiskControl(Number(event.target.value))}
                    className="w-full accent-[#cda349]"
                  />
                </label>

                <button
                  onClick={() => setCatalyst((prev) => !prev)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white"
                >
                  촉매 {catalyst ? "사용 중" : "미사용"}
                </button>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    onClick={handleLeaderAction}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white"
                  >
                    책임자 행동 기록
                  </button>
                  <button
                    onClick={handleMaterialAction}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white"
                  >
                    재료 담당 행동 기록
                  </button>
                  <button
                    onClick={handleTemperatureAction}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white"
                  >
                    온도 담당 행동 기록
                  </button>
                  <button
                    onClick={handleAnalystAction}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white"
                  >
                    분석가 행동 기록
                  </button>
                </div>
              </div>
            </section>

            <section className="glass-panel rounded-3xl p-6 shadow-panel">
              <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Mission Status</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">산소 게이지와 위험도</h2>

              <div className="mt-5 space-y-5">
                <div>
                  <div className="mb-2 flex justify-between text-sm text-white/70">
                    <span>산소 생산량</span>
                    <span>{oxygenAmount}</span>
                  </div>
                  <div className="h-4 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-goldsoft to-[#ffe39a]" style={{ width: `${oxygenAmount}%` }} />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-sm text-white/70">
                    <span>위험도</span>
                    <span>{riskLevel}</span>
                  </div>
                  <div className="h-4 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-rose-500" style={{ width: `${riskLevel}%` }} />
                  </div>
                </div>

                <div className="rounded-3xl border border-slategold/20 bg-slategold/10 p-5 text-white/85">
                  {success
                    ? "모든 역할이 참여했고, 산소량과 위험도 조건도 충족했습니다. 팀 미션 성공입니다."
                    : "산소량 80 이상, 위험도 70 미만, 역할 4개 모두 수행이 되도록 조건을 맞춰 보세요."}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button onClick={handleFinalSubmit} className="gold-button rounded-2xl px-5 py-4 text-base font-bold">
                    최종 실행
                  </button>
                  <button
                    onClick={handleSave}
                    className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-base font-semibold text-white"
                  >
                    협동 기록 저장
                  </button>
                </div>
                {saveMessage ? (
                  <div className="rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/80">{saveMessage}</div>
                ) : null}
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
