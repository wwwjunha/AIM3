"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { claimCustomReward } from "@/lib/player-progress";

type SandboxMaterial = {
  id: string;
  label: string;
  category: "liquid" | "solid" | "special";
};

type SandboxResult = {
  code: string;
  title: string;
  summary: string;
  aiExplanation: string;
  visualType: "bubbles" | "color-change" | "dissolve" | "magnetism" | "state-change" | "none";
};

const materials: SandboxMaterial[] = [
  { id: "water", label: "물", category: "liquid" },
  { id: "vinegar", label: "식초", category: "liquid" },
  { id: "lemon", label: "레몬즙", category: "liquid" },
  { id: "soap-water", label: "비눗물", category: "liquid" },
  { id: "salt-water", label: "소금물", category: "liquid" },
  { id: "sugar-water", label: "설탕물", category: "liquid" },
  { id: "baking-soda", label: "베이킹소다", category: "solid" },
  { id: "salt", label: "소금", category: "solid" },
  { id: "sugar", label: "설탕", category: "solid" },
  { id: "iron-filings", label: "철가루", category: "solid" },
  { id: "sand", label: "모래", category: "solid" },
  { id: "ice", label: "얼음", category: "solid" },
  { id: "indicator", label: "지시약", category: "special" },
  { id: "magnet", label: "자석", category: "special" },
  { id: "metal-piece", label: "금속 조각", category: "special" },
  { id: "plastic-piece", label: "플라스틱 조각", category: "special" },
  { id: "catalyst-card", label: "촉매 카드", category: "special" },
];

const tools = ["비커", "시험관", "가열 장치", "냉각 장치", "자석", "스포이드", "저울", "pH 시험지"];

const SANDBOX_NOTE_KEY = "ai-virtual-science-lab-sandbox-notes";

function getSandboxResult(selectedMaterials: string[], selectedTool: string, temperature: number): SandboxResult {
  const key = [...selectedMaterials].sort().join("+");

  if (key.includes("baking-soda") && key.includes("vinegar")) {
    return {
      code: "vinegar-baking-soda",
      title: "거품 반응 발견",
      summary: "식초와 베이킹소다가 만나 거품과 기체가 생겼습니다.",
      aiExplanation: "산성과 염기성 물질이 반응하면서 이산화탄소 기체가 만들어져 거품이 보입니다.",
      visualType: "bubbles",
    };
  }

  if (key.includes("indicator") && key.includes("lemon")) {
    return {
      code: "lemon-indicator",
      title: "산성 색 변화",
      summary: "지시약이 산성 반응을 보여 붉은 계열로 변했습니다.",
      aiExplanation: "레몬즙은 산성이어서 지시약의 색이 산성 쪽으로 변합니다.",
      visualType: "color-change",
    };
  }

  if (key.includes("indicator") && key.includes("soap-water")) {
    return {
      code: "soap-indicator",
      title: "염기성 색 변화",
      summary: "지시약이 염기성 반응을 보여 파란 보라 계열로 변했습니다.",
      aiExplanation: "비눗물은 염기성을 띠기 때문에 지시약의 색이 염기성 범위로 변합니다.",
      visualType: "color-change",
    };
  }

  if (key.includes("salt") && key.includes("water")) {
    return {
      code: "salt-water",
      title: "소금물 생성",
      summary: "소금이 물에 녹아 투명한 용액이 되었습니다.",
      aiExplanation: "소금 입자는 물속으로 퍼져 보이지 않을 만큼 작은 상태로 섞이게 됩니다.",
      visualType: "dissolve",
    };
  }

  if (key.includes("sugar") && key.includes("water")) {
    return {
      code: "sugar-water",
      title: "설탕물 생성",
      summary: "설탕이 물에 녹아 달콤한 용액이 만들어졌습니다.",
      aiExplanation: "설탕도 물에 잘 녹아 용액이 되며, 소금물과는 맛과 성질이 다릅니다.",
      visualType: "dissolve",
    };
  }

  if (key.includes("iron-filings") && (key.includes("magnet") || selectedTool === "자석")) {
    return {
      code: "iron-magnet",
      title: "자기장 반응",
      summary: "철가루가 자석 쪽으로 끌려가며 움직였습니다.",
      aiExplanation: "철은 자석의 영향을 받아 보이지 않는 자기장 방향으로 이동할 수 있습니다.",
      visualType: "magnetism",
    };
  }

  if (key.includes("ice") && (selectedTool === "가열 장치" || temperature >= 60)) {
    return {
      code: "ice-heating",
      title: temperature >= 100 ? "수증기까지 변화" : "얼음이 물로 변화",
      summary: temperature >= 100 ? "얼음이 녹아 물이 되고, 더 가열되어 수증기까지 생겼습니다." : "얼음이 녹아 액체 물이 되었습니다.",
      aiExplanation: "열을 받으면 얼음의 상태가 변하고, 온도가 충분히 높아지면 물은 다시 기체 상태로 변할 수 있습니다.",
      visualType: "state-change",
    };
  }

  return {
    code: "no-reaction",
    title: "큰 변화 없음",
    summary: "눈에 띄는 반응은 없었습니다. 다른 재료나 조건을 바꿔 보세요.",
    aiExplanation: "이 조합에서는 즉시 보이는 반응이 크지 않을 수 있습니다. 재료를 바꾸거나 온도, 도구를 조절해 보세요.",
    visualType: "none",
  };
}

function saveSandboxNote(result: SandboxResult, selectedMaterials: string[]) {
  if (typeof window === "undefined") {
    return false;
  }

  const notes = JSON.parse(window.localStorage.getItem(SANDBOX_NOTE_KEY) ?? "[]") as Array<Record<string, unknown>>;
  const next = [
    {
      id: `${result.code}-${Date.now()}`,
      title: result.title,
      materials: selectedMaterials,
      savedAt: new Date().toISOString(),
      summary: result.summary,
    },
    ...notes,
  ];
  window.localStorage.setItem(SANDBOX_NOTE_KEY, JSON.stringify(next));
  return true;
}

function VisualStage({ type }: { type: SandboxResult["visualType"] }) {
  return (
    <div className="relative h-[280px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(205,163,73,0.18),transparent_38%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(0,0,0,0.22))]">
      <div className="absolute inset-x-1/2 top-8 h-48 w-44 -translate-x-1/2 rounded-b-[2.2rem] rounded-t-[1rem] border border-slategold/40 bg-white/5" />
      <div
        className={`absolute inset-x-1/2 bottom-10 h-28 w-36 -translate-x-1/2 rounded-b-[1.8rem] transition-all duration-500 ${
          type === "color-change"
            ? "bg-gradient-to-b from-rose-300/80 to-violet-500/70"
            : type === "dissolve"
              ? "bg-gradient-to-b from-sky-200/55 to-sky-400/35"
              : type === "state-change"
                ? "bg-gradient-to-b from-sky-100/70 to-slate-200/30"
                : "bg-gradient-to-b from-goldsoft/25 to-white/10"
        }`}
      />

      {type === "bubbles"
        ? Array.from({ length: 8 }).map((_, index) => (
            <span
              key={index}
              className="absolute bottom-16 rounded-full border border-white/50 bg-white/20 animate-[float_2.6s_ease-in-out_infinite]"
              style={{
                left: `${34 + index * 4}%`,
                width: `${10 + (index % 3) * 6}px`,
                height: `${10 + (index % 3) * 6}px`,
                animationDelay: `${index * 0.12}s`,
              }}
            />
          ))
        : null}

      {type === "magnetism"
        ? Array.from({ length: 10 }).map((_, index) => (
            <span
              key={index}
              className="absolute h-1.5 w-1.5 rounded-full bg-goldsoft shadow-[0_0_14px_rgba(205,163,73,0.7)] animate-[pulse_1.8s_ease-in-out_infinite]"
              style={{
                left: `${26 + index * 5}%`,
                top: `${110 + (index % 4) * 18}px`,
              }}
            />
          ))
        : null}

      {type === "state-change" ? (
        <div className="absolute inset-x-1/2 top-12 h-20 w-24 -translate-x-1/2 rounded-full bg-white/10 blur-2xl animate-pulse" />
      ) : null}

      <div className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-black/35 px-3 py-2 text-xs text-white/75">
        {type === "none" ? "관찰 대기" : "반응 시각화"}
      </div>
    </div>
  );
}

export function SandboxLabGame() {
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedTool, setSelectedTool] = useState<string>("비커");
  const [temperature, setTemperature] = useState(25);
  const [duration, setDuration] = useState(10);
  const [result, setResult] = useState<SandboxResult | null>(null);
  const [score, setScore] = useState(0);
  const [discoveredCodes, setDiscoveredCodes] = useState<string[]>([]);
  const [showAI, setShowAI] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const selectedMaterialLabels = useMemo(
    () => materials.filter((item) => selectedMaterials.includes(item.id)).map((item) => item.label),
    [selectedMaterials],
  );

  const handleToggleMaterial = (materialId: string) => {
    setSelectedMaterials((prev) =>
      prev.includes(materialId) ? prev.filter((item) => item !== materialId) : prev.length >= 3 ? prev : [...prev, materialId],
    );
  };

  const handleRun = () => {
    const nextResult = getSandboxResult(selectedMaterials, selectedTool, temperature);
    let nextScore = score;

    if (selectedMaterials.length >= 2) {
      nextScore += 5;
    }

    nextScore += 10;

    if (nextResult.code !== "no-reaction" && !discoveredCodes.includes(nextResult.code)) {
      nextScore += 20;
      setDiscoveredCodes((prev) => [...prev, nextResult.code]);
    }

    setScore(nextScore);
    setResult(nextResult);
    setShowAI(false);
    setSaveMessage("");
  };

  const handleShowAI = () => {
    if (!showAI) {
      setScore((prev) => prev + 5);
    }
    setShowAI(true);
  };

  const handleSaveNote = () => {
    if (!result) {
      return;
    }

    const success = saveSandboxNote(result, selectedMaterialLabels);
    if (success) {
      setScore((prev) => prev + 10);
      claimCustomReward({
        rewardId: `sandbox-save-${result.code}-${selectedMaterialLabels.join("-")}`,
        sourceTitle: `샌드박스 기록: ${result.title}`,
        xpGained: 20,
        coinsGained: result.code === "no-reaction" ? 10 : 35,
        badge: result.code !== "no-reaction" ? "샌드박스 탐험가" : undefined,
        firstClearKey: result.code !== "no-reaction" ? `sandbox-${result.code}` : undefined,
      });
      setSaveMessage("실험 노트에 저장했습니다.");
    }
  };

  const handleReset = () => {
    setSelectedMaterials([]);
    setSelectedTool("비커");
    setTemperature(25);
    setDuration(10);
    setResult(null);
    setShowAI(false);
    setSaveMessage("");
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
            <p className="mt-4 text-sm uppercase tracking-[0.35em] text-goldsoft/70">Sandbox Game</p>
            <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">자유 조합 과학 샌드박스</h1>
            <p className="mt-3 max-w-3xl text-white/70">
              재료와 도구를 자유롭게 조합해 반응을 발견해 보세요. 정답이 정해진 실험이 아니라 스스로 탐구하는 게임형 실험입니다.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">선택 재료 {selectedMaterials.length}/3</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">발견한 반응 {discoveredCodes.length}개</div>
            <div className="rounded-2xl border border-slategold/20 bg-slategold/10 px-4 py-3 text-sm font-semibold text-goldsoft">점수 {score}</div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.1fr_0.95fr]">
          <section className="glass-panel rounded-3xl p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Materials</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">재료 선택</h2>
            <div className="mt-5 space-y-5">
              {(["liquid", "solid", "special"] as const).map((category) => (
                <div key={category}>
                  <p className="mb-3 text-sm font-semibold text-white/75">
                    {category === "liquid" ? "액체 재료" : category === "solid" ? "고체 재료" : "특수 재료"}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {materials
                      .filter((material) => material.category === category)
                      .map((material) => {
                        const active = selectedMaterials.includes(material.id);
                        return (
                          <button
                            key={material.id}
                            onClick={() => handleToggleMaterial(material.id)}
                            className={`rounded-full border px-3 py-2 text-sm transition ${
                              active
                                ? "border-slategold bg-slategold/12 text-goldsoft"
                                : "border-white/10 bg-white/5 text-white/80 hover:border-slategold/30"
                            }`}
                          >
                            {material.label}
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="glass-panel rounded-3xl p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Visual Lab</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">비커 시각화</h2>
            <div className="mt-5">
              <VisualStage type={result?.visualType ?? "none"} />
            </div>
            <div className="mt-5 rounded-3xl border border-white/10 bg-black/25 p-5">
              <p className="text-sm text-white/55">현재 선택</p>
              <p className="mt-2 text-lg font-semibold text-white">
                {selectedMaterialLabels.length ? selectedMaterialLabels.join(", ") : "아직 재료를 고르지 않았습니다."}
              </p>
              <p className="mt-2 text-sm text-white/65">도구: {selectedTool}</p>
            </div>
          </section>

          <section className="glass-panel rounded-3xl p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Conditions</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">조건 조절</h2>

            <div className="mt-5 space-y-5">
              <label className="block">
                <span className="mb-2 block text-sm text-white/70">실험 도구</span>
                <select
                  value={selectedTool}
                  onChange={(event) => setSelectedTool(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                >
                  {tools.map((tool) => (
                    <option key={tool} value={tool}>
                      {tool}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-white/70">온도: {temperature}°C</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={temperature}
                  onChange={(event) => setTemperature(Number(event.target.value))}
                  className="w-full accent-[#cda349]"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-white/70">시간: {duration}초</span>
                <input
                  type="range"
                  min={1}
                  max={60}
                  value={duration}
                  onChange={(event) => setDuration(Number(event.target.value))}
                  className="w-full accent-[#cda349]"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <button onClick={handleRun} className="gold-button rounded-2xl px-4 py-3 text-sm font-bold">
                  실험 실행
                </button>
                <button
                  onClick={handleReset}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white"
                >
                  초기화
                </button>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <section className="glass-panel rounded-3xl p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Result</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">결과 요약</h2>
            <div className="mt-5 rounded-3xl border border-white/10 bg-black/25 p-5">
              <div className="inline-flex rounded-full border border-slategold/25 bg-slategold/10 px-3 py-1 text-xs font-semibold text-goldsoft">
                {result?.title ?? "아직 실행 전"}
              </div>
              <p className="mt-4 text-white/80">
                {result?.summary ?? "재료 두 개 이상을 고른 뒤 실험을 실행하면 결과가 나타납니다."}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={handleShowAI}
                  disabled={!result}
                  className="rounded-2xl border border-slategold/20 bg-slategold/10 px-4 py-3 text-sm font-semibold text-goldsoft disabled:opacity-40"
                >
                  AI 설명 보기
                </button>
                <button
                  onClick={handleSaveNote}
                  disabled={!result}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white disabled:opacity-40"
                >
                  실험 기록 저장
                </button>
              </div>
              {saveMessage ? (
                <div className="mt-4 rounded-2xl border border-slategold/20 bg-slategold/10 p-4 text-sm text-white/80">
                  {saveMessage}
                </div>
              ) : null}
            </div>
          </section>

          <section className="glass-panel rounded-3xl p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">AI Coach</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">탐구 설명</h2>
            <div className="mt-5 rounded-3xl border border-slategold/20 bg-slategold/10 p-5 text-white/85">
              {showAI && result
                ? result.aiExplanation
                : "결과를 실행한 뒤 AI 설명 보기 버튼을 누르면 반응 원리를 쉽게 확인할 수 있습니다."}
            </div>
            <div className="mt-5 rounded-3xl border border-white/10 bg-black/25 p-5 text-sm text-white/72">
              발견 목록: {discoveredCodes.length ? discoveredCodes.join(", ") : "아직 발견한 반응이 없습니다."}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
