"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AIExperimentCoach } from "@/components/experiments/AIExperimentCoach";
import { ControlPanel } from "@/components/experiments/ControlPanel";
import { ExperimentReport } from "@/components/experiments/ExperimentReport";
import { MissionPanel } from "@/components/experiments/MissionPanel";
import { QuizBox } from "@/components/experiments/QuizBox";
import { ResultPanel } from "@/components/experiments/ResultPanel";
import { ScorePanel } from "@/components/experiments/ScorePanel";
import { SimulationCanvas } from "@/components/experiments/SimulationCanvas";
import { CircuitSimulation } from "@/components/experiments/simulations/CircuitSimulation";
import { DensitySimulation } from "@/components/experiments/simulations/DensitySimulation";
import { GeneticsSimulation } from "@/components/experiments/simulations/GeneticsSimulation";
import { LightReflectionSimulation } from "@/components/experiments/simulations/LightReflectionSimulation";
import { MagnetSimulation } from "@/components/experiments/simulations/MagnetSimulation";
import { PHSimulation } from "@/components/experiments/simulations/PHSimulation";
import { ProjectileSimulation } from "@/components/experiments/simulations/ProjectileSimulation";
import { ReactionRateSimulation } from "@/components/experiments/simulations/ReactionRateSimulation";
import { WaterStateSimulation } from "@/components/experiments/simulations/WaterStateSimulation";
import { evaluateMission, getMissionsByExperiment } from "@/lib/mission-utils";
import { COMPLETE_REWARD, OBSERVE_REWARD, QUIZ_REWARD, RUN_REWARD, XP_PER_SCORE } from "@/lib/scoring";
import {
  CircuitResult,
  CircuitValues,
  DensityResult,
  DensityValues,
  GeneticsResult,
  GeneticsValues,
  LightReflectionValues,
  MagnetResult,
  MagnetValues,
  PHResult,
  PHValues,
  ProjectileResult,
  ProjectileValues,
  ReactionRateResult,
  ReactionRateValues,
  ReflectionResult,
  WaterResult,
  WaterValues,
  defaultDensityByObject,
  deriveCircuitResult,
  deriveDensityResult,
  deriveGeneticsResult,
  deriveLightReflectionResult,
  deriveMagnetResult,
  derivePHResult,
  deriveProjectileResult,
  deriveReactionRateResult,
  deriveWaterResult,
  getDefaultValues,
} from "@/lib/simulation-utils";
import { ExperimentDefinition, SimulationResult } from "@/types/experiment";
import { MissionResult, QuizResult } from "@/types/report";

type ExperimentShellProps = {
  experiment: ExperimentDefinition;
};

type ExperimentPhase = "intro" | "running" | "completed";

type SimulationValues =
  | WaterValues
  | MagnetValues
  | LightReflectionValues
  | CircuitValues
  | PHValues
  | DensityValues
  | ProjectileValues
  | ReactionRateValues
  | GeneticsValues;

function getMissionStatusText(
  experimentType: ExperimentDefinition["simulationType"],
  values: SimulationValues,
  result: SimulationResult,
) {
  switch (experimentType) {
    case "water-state":
      return `현재 온도 ${(values as WaterValues).temperature}°C, 상태 ${(result as WaterResult).phaseLabel}`;
    case "magnet-force":
      return `자석 조합 ${(values as MagnetValues).leftPole}-${(values as MagnetValues).rightPole}, 결과 ${(result as MagnetResult).headline}`;
    case "light-reflection":
      return `입사각 ${(values as LightReflectionValues).incidenceAngle}°, 반사각 ${(result as ReflectionResult).reflectionAngle}°`;
    case "electric-circuit":
      return `전류 ${(result as CircuitResult).current}A, 스위치 ${(values as CircuitValues).switchOn ? "ON" : "OFF"}`;
    case "ph-reaction":
      return `선택 용액 ${(values as PHValues).liquidLabel}, pH ${(result as PHResult).ph}`;
    case "density":
      return `밀도 ${(result as DensityResult).density}g/cm³, 결과 ${(result as DensityResult).buoyancyLabel}`;
    case "projectile-motion":
      return `수평 도달 거리 ${(result as ProjectileResult).distance}m`;
    case "reaction-rate":
      return `반응 속도 ${(result as ReactionRateResult).rate}, 촉매 ${(values as ReactionRateValues).catalyst ? "사용" : "미사용"}`;
    case "genetics":
      return `부모 ${(values as GeneticsValues).parentA} × ${(values as GeneticsValues).parentB}, 열성 비율 ${(result as GeneticsResult).phenotypeRatio[1]?.value ?? 0}%`;
    default:
      return result.headline;
  }
}

function StatChip({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
      <p className="text-xs uppercase tracking-[0.2em] text-white/45">{label}</p>
      <p className="mt-2 text-base font-semibold text-white">{value}</p>
    </div>
  );
}

function StageTracker({ phase }: { phase: ExperimentPhase }) {
  const currentStep = phase === "intro" ? 1 : phase === "running" ? 2 : 4;
  const steps = [
    { step: 1, label: "탐험 준비" },
    { step: 2, label: "실험 플레이" },
    { step: 3, label: "관찰 수집" },
    { step: 4, label: "보상 열기" },
  ];

  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {steps.map((item) => {
        const isActive = item.step === currentStep;
        const isDone = item.step < currentStep;

        return (
          <div
            key={item.step}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              isActive
                ? "border-slategold bg-slategold/15 text-goldsoft shadow-[0_0_20px_rgba(246,223,155,0.12)]"
                : isDone
                  ? "border-sky-200/20 bg-sky-200/10 text-sky-100"
                  : "border-white/10 bg-white/5 text-white/60"
            }`}
          >
            {isDone ? "완료" : `STEP ${item.step}`} · {item.label}
          </div>
        );
      })}
    </div>
  );
}

export function ExperimentShell({ experiment }: ExperimentShellProps) {
  const simulationType = experiment.simulationType;
  const isRemixedExperiment = experiment.id !== simulationType;
  const [phase, setPhase] = useState<ExperimentPhase>("intro");
  const [values, setValues] = useState<SimulationValues>(() => getDefaultValues(simulationType));
  const [hasRun, setHasRun] = useState(false);
  const [hasObserved, setHasObserved] = useState(false);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);
  const [answeredQuizIndexes, setAnsweredQuizIndexes] = useState<number[]>([]);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [missionIndex, setMissionIndex] = useState(0);
  const [completedMissionIds, setCompletedMissionIds] = useState<string[]>([]);
  const [missionBadges, setMissionBadges] = useState<string[]>([]);
  const [previousRunResult, setPreviousRunResult] = useState<SimulationResult | undefined>(undefined);
  const [lastRunResult, setLastRunResult] = useState<SimulationResult | undefined>(undefined);
  const [showMission, setShowMission] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showCoach, setShowCoach] = useState(false);
  const [showReport, setShowReport] = useState(false);

  const derivedResult = useMemo(() => {
    switch (simulationType) {
      case "water-state":
        return deriveWaterResult(values as WaterValues);
      case "magnet-force":
        return deriveMagnetResult(values as MagnetValues);
      case "light-reflection":
        return deriveLightReflectionResult(values as LightReflectionValues);
      case "electric-circuit":
        return deriveCircuitResult(values as CircuitValues);
      case "ph-reaction":
        return derivePHResult(values as PHValues);
      case "density":
        return deriveDensityResult(values as DensityValues);
      case "projectile-motion":
        return deriveProjectileResult(values as ProjectileValues);
      case "reaction-rate":
        return deriveReactionRateResult(values as ReactionRateValues);
      case "genetics":
        return deriveGeneticsResult(values as GeneticsValues);
      default:
        return deriveWaterResult(values as WaterValues);
    }
  }, [simulationType, values]);

  const missions = useMemo(() => getMissionsByExperiment(experiment.id), [experiment.id]);
  const currentMission = missions[missionIndex] ?? missions[0];
  const currentQuiz = experiment.quiz[quizIndex];

  const missionEvaluation =
    currentMission
      ? evaluateMission(
          currentMission,
          { hasRun, hasObserved, values, previousRunResult },
          derivedResult,
          completedMissionIds.includes(currentMission.id),
        )
      : {
          success: false,
          statusText: "등록된 미션이 없습니다.",
          hintText: "이 실험은 기본 실험 모드로만 진행됩니다.",
        };

  const progress = Math.min(
    100,
    (hasRun ? 20 : 0) +
      (hasObserved ? 15 : 0) +
      (quizCorrect / experiment.quiz.length) * 25 +
      (missions.length ? (completedMissionIds.length / missions.length) * 20 : 0) +
      (phase === "completed" ? 20 : 0),
  );

  const selectedValueSummary = useMemo(() => {
    switch (simulationType) {
      case "water-state":
        return [
          { label: "온도", value: `${(values as WaterValues).temperature}°C` },
          { label: "마지막 조작", value: (values as WaterValues).actionLabel },
          { label: "현재 상태", value: (derivedResult as WaterResult).phaseLabel },
        ];
      case "magnet-force":
        return [
          { label: "왼쪽 극", value: (values as MagnetValues).leftPole },
          { label: "오른쪽 극", value: (values as MagnetValues).rightPole },
          { label: "거리", value: (values as MagnetValues).distanceLabel },
        ];
      case "light-reflection":
        return [
          { label: "입사각", value: `${(values as LightReflectionValues).incidenceAngle}°` },
          { label: "거울", value: (derivedResult as ReflectionResult).mirrorLabel },
          { label: "반사각", value: `${(derivedResult as ReflectionResult).reflectionAngle}°` },
        ];
      case "electric-circuit":
        return [
          { label: "전압", value: `${(values as CircuitValues).voltage}V` },
          { label: "저항", value: `${(values as CircuitValues).resistance}Ω` },
          { label: "스위치", value: (values as CircuitValues).switchOn ? "ON" : "OFF" },
        ];
      case "ph-reaction":
        return [
          { label: "용액", value: (values as PHValues).liquidLabel },
          { label: "pH", value: String((derivedResult as PHResult).ph) },
          { label: "분류", value: (derivedResult as PHResult).stateLabel },
        ];
      case "density":
        return [
          { label: "물체", value: (values as DensityValues).objectLabel },
          { label: "질량", value: `${(values as DensityValues).mass}g` },
          { label: "부피", value: `${(values as DensityValues).volume}cm³` },
        ];
      case "projectile-motion":
        return [
          { label: "발사각", value: `${(values as ProjectileValues).angle}°` },
          { label: "초기 속도", value: `${(values as ProjectileValues).speed}m/s` },
          { label: "도달 거리", value: `${(derivedResult as ProjectileResult).distance}m` },
        ];
      case "reaction-rate":
        return [
          { label: "온도", value: `${(values as ReactionRateValues).temperature}°C` },
          { label: "농도", value: `${(values as ReactionRateValues).concentration}단계` },
          { label: "촉매", value: (values as ReactionRateValues).catalyst ? "사용" : "미사용" },
        ];
      case "genetics":
        return [
          { label: "부모 A", value: (values as GeneticsValues).parentA },
          { label: "부모 B", value: (values as GeneticsValues).parentB },
          { label: "형질", value: (values as GeneticsValues).traitLabel },
        ];
      default:
        return [];
    }
  }, [derivedResult, simulationType, values]);

  const coachState = useMemo(
    () =>
      ({
        ...(values as Record<string, unknown>),
        ...Object.fromEntries(selectedValueSummary.map((item) => [item.label, item.value])),
      }) as Record<string, unknown>,
    [selectedValueSummary, values],
  );

  const missionResults = useMemo<MissionResult[]>(
    () =>
      missions.map((mission) => ({
        id: mission.id,
        title: mission.title,
        completed: completedMissionIds.includes(mission.id),
      })),
    [completedMissionIds, missions],
  );

  const quizResults = useMemo<QuizResult[]>(
    () =>
      experiment.quiz.map((quiz, index) => ({
        question: quiz.question,
        wasCorrect: answeredQuizIndexes.includes(index),
      })),
    [answeredQuizIndexes, experiment.quiz],
  );

  const addScore = (points: number) => {
    setScore((prev) => prev + points);
    setXp((prev) => prev + points * XP_PER_SCORE);
  };

  const addMissionReward = (rewardScore: number, rewardXp: number, badge?: string) => {
    setScore((prev) => prev + rewardScore);
    setXp((prev) => prev + rewardXp);
    if (badge) {
      setMissionBadges((prev) => (prev.includes(badge) ? prev : [...prev, badge]));
    }
  };

  const collapsePostPanels = () => {
    setShowMission(false);
    setShowQuiz(false);
    setShowCoach(false);
    setShowReport(false);
  };

  const resetAttempt = () => {
    setValues(getDefaultValues(simulationType));
    setHasRun(false);
    setHasObserved(false);
    setSelectedQuizOption(null);
    setQuizFeedback(null);
    setPreviousRunResult(undefined);
    setLastRunResult(undefined);
    setPhase("running");
    collapsePostPanels();
  };

  const resetAll = () => {
    setValues(getDefaultValues(simulationType));
    setHasRun(false);
    setHasObserved(false);
    setScore(0);
    setXp(0);
    setQuizIndex(0);
    setSelectedQuizOption(null);
    setQuizFeedback(null);
    setAnsweredQuizIndexes([]);
    setQuizCorrect(0);
    setMissionIndex(0);
    setCompletedMissionIds([]);
    setMissionBadges([]);
    setPreviousRunResult(undefined);
    setLastRunResult(undefined);
    setPhase("intro");
    collapsePostPanels();
  };

  const handleMissionSuccess = () => {
    if (!currentMission || completedMissionIds.includes(currentMission.id)) {
      return;
    }

    setCompletedMissionIds((prev) => [...prev, currentMission.id]);
    addMissionReward(currentMission.rewardScore, currentMission.rewardXp, currentMission.badge);
  };

  const handleStartExperiment = () => {
    setPhase("running");
    collapsePostPanels();
  };

  const handleRun = () => {
    const priorResult = lastRunResult;

    if (!hasRun) {
      addScore(RUN_REWARD);
      setHasRun(true);
    }

    setPreviousRunResult(priorResult);
    setLastRunResult(derivedResult);

    if (
      currentMission?.checkMission(
        { hasRun: true, hasObserved, values, previousRunResult: priorResult },
        derivedResult,
      )
    ) {
      handleMissionSuccess();
    }
  };

  const handleObserve = () => {
    if (!hasObserved) {
      addScore(OBSERVE_REWARD);
      setHasObserved(true);
    }
  };

  const handleComplete = () => {
    if (phase === "completed") {
      return;
    }

    addScore(COMPLETE_REWARD);
    setPhase("completed");
    collapsePostPanels();
  };

  const handleCheckQuiz = () => {
    if (!selectedQuizOption) {
      setQuizFeedback("먼저 보기 하나를 선택해 주세요.");
      return;
    }

    if (selectedQuizOption === currentQuiz.answer) {
      if (!answeredQuizIndexes.includes(quizIndex)) {
        addScore(QUIZ_REWARD);
        setQuizCorrect((prev) => prev + 1);
        setAnsweredQuizIndexes((prev) => [...prev, quizIndex]);
      }

      setQuizFeedback("정답입니다. 보상이 반영되었어요.");
      return;
    }

    setQuizFeedback(`아쉽지만 오답입니다. 힌트: ${currentQuiz.hint}`);
  };

  const handleNextQuiz = () => {
    if (quizIndex < experiment.quiz.length - 1) {
      setQuizIndex((prev) => prev + 1);
      setSelectedQuizOption(null);
      setQuizFeedback(null);
    }
  };

  const handleNextMission = () => {
    if (missionIndex < missions.length - 1) {
      setMissionIndex((prev) => prev + 1);
      resetAttempt();
    }
  };

  const renderControlInputs = () => {
    switch (simulationType) {
      case "water-state": {
        const currentValues = values as WaterValues;
        return (
          <>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">온도 조절: {currentValues.temperature}°C</span>
              <input
                type="range"
                min={-20}
                max={120}
                value={currentValues.temperature}
                onChange={(event) =>
                  setValues({ ...currentValues, temperature: Number(event.target.value) })
                }
                className="w-full accent-[#cda349]"
              />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                onClick={() =>
                  setValues({
                    ...currentValues,
                    temperature: Math.min(120, currentValues.temperature + 10),
                    actionLabel: "가열하기",
                  })
                }
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                가열하기
              </button>
              <button
                onClick={() =>
                  setValues({
                    ...currentValues,
                    temperature: Math.max(-20, currentValues.temperature - 10),
                    actionLabel: "냉각하기",
                  })
                }
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                냉각하기
              </button>
            </div>
          </>
        );
      }
      case "magnet-force": {
        const currentValues = values as MagnetValues;
        return (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-white/70">왼쪽 자석 극</span>
                <select
                  value={currentValues.leftPole}
                  onChange={(event) =>
                    setValues({ ...currentValues, leftPole: event.target.value as "N" | "S" })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                >
                  <option value="N">N극</option>
                  <option value="S">S극</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-white/70">오른쪽 자석 극</span>
                <select
                  value={currentValues.rightPole}
                  onChange={(event) =>
                    setValues({ ...currentValues, rightPole: event.target.value as "N" | "S" })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                >
                  <option value="N">N극</option>
                  <option value="S">S극</option>
                </select>
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">거리: {currentValues.distanceLabel}</span>
              <input
                type="range"
                min={1}
                max={3}
                step={1}
                value={currentValues.distance}
                onChange={(event) => {
                  const distance = Number(event.target.value) as 1 | 2 | 3;
                  setValues({
                    ...currentValues,
                    distance,
                    distanceLabel: distance === 1 ? "가까움" : distance === 2 ? "보통" : "멀리",
                  });
                }}
                className="w-full accent-[#cda349]"
              />
            </label>
          </>
        );
      }
      case "light-reflection": {
        const currentValues = values as LightReflectionValues;
        return (
          <>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">입사각 조절: {currentValues.incidenceAngle}°</span>
              <input
                type="range"
                min={10}
                max={80}
                value={currentValues.incidenceAngle}
                onChange={(event) =>
                  setValues({ ...currentValues, incidenceAngle: Number(event.target.value) })
                }
                className="w-full accent-[#cda349]"
              />
            </label>
            <div className="grid gap-3 sm:grid-cols-3">
              <button
                onClick={() => setValues({ ...currentValues, mirrorType: "horizontal" })}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                수평 거울
              </button>
              <button
                onClick={() => setValues({ ...currentValues, mirrorType: "tilted" })}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                기울어진 거울
              </button>
              <button
                onClick={() => setValues({ ...currentValues, hasBeam: true })}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                빛 비추기
              </button>
            </div>
          </>
        );
      }
      case "electric-circuit": {
        const currentValues = values as CircuitValues;
        return (
          <>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">전압: {currentValues.voltage}V</span>
              <input
                type="range"
                min={1}
                max={12}
                value={currentValues.voltage}
                onChange={(event) =>
                  setValues({ ...currentValues, voltage: Number(event.target.value) })
                }
                className="w-full accent-[#cda349]"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">저항: {currentValues.resistance}Ω</span>
              <input
                type="range"
                min={1}
                max={20}
                value={currentValues.resistance}
                onChange={(event) =>
                  setValues({ ...currentValues, resistance: Number(event.target.value) })
                }
                className="w-full accent-[#cda349]"
              />
            </label>
            <button
              onClick={() => setValues({ ...currentValues, switchOn: !currentValues.switchOn })}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
            >
              스위치 {currentValues.switchOn ? "OFF" : "ON"}
            </button>
          </>
        );
      }
      case "ph-reaction": {
        const currentValues = values as PHValues;
        return (
          <label className="block">
            <span className="mb-2 block text-sm text-white/70">용액 선택</span>
            <select
              value={currentValues.liquid}
              onChange={(event) => {
                const liquid = event.target.value as PHValues["liquid"];
                const labels: Record<PHValues["liquid"], string> = {
                  lemon: "레몬즙",
                  water: "물",
                  soap: "비눗물",
                  vinegar: "식초",
                  bakingSoda: "베이킹소다 용액",
                };
                setValues({ ...currentValues, liquid, liquidLabel: labels[liquid] });
              }}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
            >
              <option value="lemon">레몬즙</option>
              <option value="water">물</option>
              <option value="soap">비눗물</option>
              <option value="vinegar">식초</option>
              <option value="bakingSoda">베이킹소다 용액</option>
            </select>
          </label>
        );
      }
      case "density": {
        const currentValues = values as DensityValues;
        return (
          <>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">물체 선택</span>
              <select
                value={currentValues.objectType}
                onChange={(event) => {
                  const objectType = event.target.value as DensityValues["objectType"];
                  const defaults = defaultDensityByObject[objectType];
                  setValues({
                    objectType,
                    objectLabel: defaults.label,
                    mass: defaults.mass,
                    volume: defaults.volume,
                  });
                }}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                <option value="wood">나무</option>
                <option value="plastic">플라스틱</option>
                <option value="aluminum">알루미늄</option>
                <option value="iron">철</option>
                <option value="rubber">고무</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">질량: {currentValues.mass}g</span>
              <input
                type="range"
                min={10}
                max={500}
                value={currentValues.mass}
                onChange={(event) => setValues({ ...currentValues, mass: Number(event.target.value) })}
                className="w-full accent-[#cda349]"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">부피: {currentValues.volume}cm³</span>
              <input
                type="range"
                min={10}
                max={300}
                value={currentValues.volume}
                onChange={(event) => setValues({ ...currentValues, volume: Number(event.target.value) })}
                className="w-full accent-[#cda349]"
              />
            </label>
          </>
        );
      }
      case "projectile-motion": {
        const currentValues = values as ProjectileValues;
        return (
          <>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">발사각: {currentValues.angle}°</span>
              <input
                type="range"
                min={10}
                max={80}
                value={currentValues.angle}
                onChange={(event) => setValues({ ...currentValues, angle: Number(event.target.value) })}
                className="w-full accent-[#cda349]"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">초기 속도: {currentValues.speed}m/s</span>
              <input
                type="range"
                min={5}
                max={50}
                value={currentValues.speed}
                onChange={(event) => setValues({ ...currentValues, speed: Number(event.target.value) })}
                className="w-full accent-[#cda349]"
              />
            </label>
          </>
        );
      }
      case "reaction-rate": {
        const currentValues = values as ReactionRateValues;
        return (
          <>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">온도: {currentValues.temperature}°C</span>
              <input
                type="range"
                min={10}
                max={100}
                value={currentValues.temperature}
                onChange={(event) =>
                  setValues({ ...currentValues, temperature: Number(event.target.value) })
                }
                className="w-full accent-[#cda349]"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">농도: {currentValues.concentration}단계</span>
              <input
                type="range"
                min={1}
                max={10}
                value={currentValues.concentration}
                onChange={(event) =>
                  setValues({ ...currentValues, concentration: Number(event.target.value) })
                }
                className="w-full accent-[#cda349]"
              />
            </label>
            <button
              onClick={() => setValues({ ...currentValues, catalyst: !currentValues.catalyst })}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
            >
              촉매 {currentValues.catalyst ? "해제" : "사용"}
            </button>
          </>
        );
      }
      case "genetics": {
        const currentValues = values as GeneticsValues;
        return (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-white/70">부모 A 유전자형</span>
                <select
                  value={currentValues.parentA}
                  onChange={(event) =>
                    setValues({ ...currentValues, parentA: event.target.value as GeneticsValues["parentA"] })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                >
                  <option value="AA">AA</option>
                  <option value="Aa">Aa</option>
                  <option value="aa">aa</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-white/70">부모 B 유전자형</span>
                <select
                  value={currentValues.parentB}
                  onChange={(event) =>
                    setValues({ ...currentValues, parentB: event.target.value as GeneticsValues["parentB"] })
                  }
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
                >
                  <option value="AA">AA</option>
                  <option value="Aa">Aa</option>
                  <option value="aa">aa</option>
                </select>
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm text-white/70">형질 선택</span>
              <select
                value={currentValues.trait}
                onChange={(event) => {
                  const trait = event.target.value as GeneticsValues["trait"];
                  const labels: Record<GeneticsValues["trait"], string> = {
                    peas: "완두콩 색",
                    flowers: "꽃 색",
                    dogs: "강아지 털 길이",
                  };
                  setValues({ ...currentValues, trait, traitLabel: labels[trait] });
                }}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
              >
                <option value="peas">완두콩 색</option>
                <option value="flowers">꽃 색</option>
                <option value="dogs">강아지 털 길이</option>
              </select>
            </label>
          </>
        );
      }
      default:
        return null;
    }
  };

  const renderSimulation = () => {
    switch (simulationType) {
      case "water-state":
        return (
          <WaterStateSimulation
            result={derivedResult as WaterResult}
            experimentId={experiment.id}
            displayTitle={experiment.title}
          />
        );
      case "magnet-force":
        return (
          <MagnetSimulation
            result={derivedResult as MagnetResult}
            experimentId={experiment.id}
            displayTitle={experiment.title}
          />
        );
      case "light-reflection":
        return (
          <LightReflectionSimulation
            result={derivedResult as ReflectionResult}
            hasBeam={(values as LightReflectionValues).hasBeam}
            experimentId={experiment.id}
            displayTitle={experiment.title}
          />
        );
      case "electric-circuit":
        return (
          <CircuitSimulation
            result={derivedResult as CircuitResult}
            experimentId={experiment.id}
            displayTitle={experiment.title}
          />
        );
      case "ph-reaction":
        return <PHSimulation result={derivedResult as PHResult} experimentId={experiment.id} displayTitle={experiment.title} />;
      case "density":
        return (
          <DensitySimulation
            result={derivedResult as DensityResult}
            hasDropped={hasObserved}
            experimentId={experiment.id}
            displayTitle={experiment.title}
          />
        );
      case "projectile-motion":
        return (
          <ProjectileSimulation
            result={derivedResult as ProjectileResult}
            experimentId={experiment.id}
            displayTitle={experiment.title}
          />
        );
      case "reaction-rate":
        return (
          <ReactionRateSimulation
            result={derivedResult as ReactionRateResult}
            experimentId={experiment.id}
            displayTitle={experiment.title}
          />
        );
      case "genetics":
        return (
          <GeneticsSimulation
            result={derivedResult as GeneticsResult}
            experimentId={experiment.id}
            displayTitle={experiment.title}
          />
        );
      default:
        return null;
    }
  };

  const postActionButtons = [
    {
      key: "mission",
      label: "미션 보기",
      active: showMission,
      onClick: () => setShowMission((prev) => !prev),
    },
    {
      key: "quiz",
      label: "퀴즈 풀기",
      active: showQuiz,
      onClick: () => setShowQuiz((prev) => !prev),
    },
    {
      key: "coach",
      label: "AI 코치 열기",
      active: showCoach,
      onClick: () => setShowCoach((prev) => !prev),
    },
    {
      key: "report",
      label: "리포트 보기",
      active: showReport,
      onClick: () => setShowReport((prev) => !prev),
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <StageTracker phase={phase} />
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Link href="/experiments" className="text-sm font-semibold text-goldsoft hover:text-goldsoft/85">
            실험 목록으로
          </Link>
          <p className="mt-4 text-sm uppercase tracking-[0.35em] text-goldsoft/70">AI Virtual Science Lab</p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">{experiment.title}</h1>
          <p className="mt-3 max-w-3xl text-white/70">{experiment.goal}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-slategold/25 bg-slategold/10 px-3 py-2 text-sm font-semibold text-goldsoft">
              오늘의 퀘스트
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/78">
              조작하고 관찰하고 보상 열기
            </span>
            <span className="rounded-full border border-sky-200/15 bg-sky-200/10 px-3 py-2 text-sm text-sky-100">
              아기자기 탐험 모드
            </span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <StatChip label="학년" value={experiment.gradeLabel} />
          <StatChip label="난이도" value={experiment.difficulty} />
          <StatChip label="예상 시간" value={experiment.duration} />
        </div>
      </div>

      {phase === "intro" ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_0.92fr]">
          <section className="glass-panel rounded-3xl p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Quest Start</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">실험 시작 전 안내</h2>
            <p className="mt-3 text-white/72">{experiment.summary}</p>

            <div className="mt-6 rounded-3xl border border-[#f7d98b]/20 bg-[linear-gradient(135deg,rgba(246,223,155,0.12),rgba(143,211,255,0.08))] p-5">
              <p className="text-sm font-semibold text-goldsoft">오늘의 메인 퀘스트</p>
              <p className="mt-2 text-lg font-semibold text-white">{experiment.mission}</p>
              <p className="mt-3 text-sm leading-6 text-white/72">
                장면을 하나씩 열어 보고, 결과를 모으고, 마지막에 보상까지 챙기는 게임처럼 진행해 보세요.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
                <p className="text-sm text-white/55">학습 개념</p>
                <p className="mt-2 text-lg font-semibold text-white">{experiment.concept}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-black/25 p-5">
                <p className="text-sm text-white/55">실험 목표</p>
                <p className="mt-2 text-lg font-semibold text-white">{experiment.mission}</p>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-slategold/20 bg-slategold/10 p-5">
              <p className="text-sm font-semibold text-goldsoft">사용 도구</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {experiment.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-slategold/30 bg-black/20 px-3 py-2 text-sm text-white/85"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button onClick={handleStartExperiment} className="gold-button rounded-2xl px-6 py-4 text-base font-bold">
                실험 시작하기
              </button>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/70">
                시작 후에는 조작 영역, 시뮬레이션, 결과 요약만 먼저 보여집니다.
              </div>
            </div>
          </section>

          <SimulationCanvas
            title={isRemixedExperiment ? experiment.title : "미리보기"}
            subtitle={experiment.visualHint}
            variant={isRemixedExperiment ? "remix" : "default"}
            badgeText={isRemixedExperiment ? "추가 실험" : undefined}
          >
            {renderSimulation()}
          </SimulationCanvas>
        </div>
      ) : null}

      {phase === "running" ? (
        <div className="space-y-6">
          <div className="rounded-3xl border border-[#f7d98b]/20 bg-[linear-gradient(135deg,rgba(246,223,155,0.12),rgba(143,211,255,0.06))] p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-goldsoft/70">Play Mode</p>
                <h2 className="mt-2 text-xl font-semibold text-white">실험 스테이지 진행 중</h2>
                <p className="mt-2 text-sm leading-6 text-white/72">
                  조작 버튼으로 장면을 바꾸고, 관찰 결과를 수집하면서 미션 게이지를 채워 보세요.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/78">
                목표: 미션 {completedMissionIds.length}/{missions.length || 1} 클리어
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <StatChip label="점수" value={score} />
            <StatChip label="탐험 XP" value={xp} />
            <StatChip label="진행률" value={`${progress}%`} />
            <StatChip label="미션 달성" value={`${completedMissionIds.length}/${missions.length || 1}`} />
          </div>

          <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
            <div className="space-y-6">
              <div className="rounded-3xl border border-sky-200/15 bg-sky-200/5 p-5">
                <p className="text-sm font-semibold text-sky-100">플레이 팁</p>
                <p className="mt-2 text-sm leading-6 text-white/72">
                  값을 조금씩 바꾸면서 비교하면 같은 실험도 여러 장면을 여는 퍼즐처럼 느껴집니다.
                </p>
              </div>

              <ControlPanel title="조작 패널" description={experiment.controlsDescription}>
                {renderControlInputs()}
                <div className="grid gap-3 sm:grid-cols-3">
                  <button onClick={handleRun} className="gold-button rounded-2xl px-4 py-3 text-sm font-bold">
                    실험 실행
                  </button>
                  <button
                    onClick={handleObserve}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white"
                  >
                    결과 관찰
                  </button>
                  <button
                    onClick={resetAttempt}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white"
                  >
                    다시 설정
                  </button>
                </div>
              </ControlPanel>

              <ResultPanel experiment={experiment} result={derivedResult} hasObserved={hasObserved} />

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Boss Gate</p>
                <h2 className="mt-2 text-xl font-semibold text-white">실험을 마쳤다면 완료하세요</h2>
                <p className="mt-3 text-sm text-white/68">
                  미션, 퀴즈, AI 코치, 리포트는 완료 후에 필요한 것만 열어볼 수 있습니다.
                </p>
                <button onClick={handleComplete} className="gold-button mt-5 rounded-2xl px-6 py-4 text-base font-bold">
                  실험 완료
                </button>
              </div>
            </div>

            <SimulationCanvas
              title={isRemixedExperiment ? `${experiment.title} 시뮬레이션` : "실험 시뮬레이션"}
              subtitle={experiment.visualHint}
              variant={isRemixedExperiment ? "remix" : "default"}
              badgeText={isRemixedExperiment ? "새 실험 화면" : undefined}
            >
              {renderSimulation()}
            </SimulationCanvas>
          </div>
        </div>
      ) : null}

      {phase === "completed" ? (
        <div className="space-y-6">
          <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
            <div className="space-y-6">
              <div className="glass-panel rounded-3xl p-6 shadow-panel">
                <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Treasure Opened</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">실험이 완료되었습니다</h2>
                <p className="mt-3 text-white/70">
                  결과를 확인한 뒤 필요한 학습 도구만 선택해서 이어서 볼 수 있어요.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <StatChip label="최종 점수" value={score} />
                  <StatChip label="획득 XP" value={xp} />
                  <StatChip label="퀴즈 정답" value={quizCorrect} />
                  <StatChip label="획득 배지" value={missionBadges[missionBadges.length - 1] ?? experiment.badge} />
                </div>
              </div>

              <ScorePanel
                score={score}
                xp={xp}
                badge={experiment.badge}
                quizCorrect={quizCorrect}
                progress={progress}
                missionCompletedCount={completedMissionIds.length}
                totalMissionCount={missions.length}
                missionBadge={missionBadges[missionBadges.length - 1]}
              />
            </div>

            <SimulationCanvas
              title={isRemixedExperiment ? `${experiment.title} 최종 화면` : "최종 시뮬레이션 화면"}
              subtitle="완료 시점의 상태를 다시 확인해 보세요"
              variant={isRemixedExperiment ? "remix" : "default"}
              badgeText={isRemixedExperiment ? "완료 장면" : undefined}
            >
              {renderSimulation()}
            </SimulationCanvas>
          </div>

          <div className="glass-panel rounded-3xl p-6 shadow-panel">
            <p className="text-sm uppercase tracking-[0.3em] text-goldsoft/70">Bonus Room</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">추가 학습 열기</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {postActionButtons.map((button) => (
                <button
                  key={button.key}
                  onClick={button.onClick}
                  className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                    button.active
                      ? "border-slategold bg-slategold/12 text-goldsoft"
                      : "border-white/10 bg-white/5 text-white hover:border-slategold/25"
                  }`}
                >
                  {button.label}
                </button>
              ))}
              <button
                onClick={resetAttempt}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white"
              >
                다시 실험하기
              </button>
            </div>
          </div>

          {showMission && currentMission ? (
            <MissionPanel
              missionTitle={currentMission.title}
              missionDescription={currentMission.description}
              targetText={currentMission.targetText}
              rewardXp={currentMission.rewardXp}
              rewardScore={currentMission.rewardScore}
              rewardBadge={currentMission.badge}
              currentStatus={getMissionStatusText(experiment.simulationType, values, derivedResult)}
              isSuccess={missionEvaluation.success}
              hintText={missionEvaluation.hintText}
              missionIndex={missionIndex}
              totalMissions={missions.length}
              onRetry={resetAttempt}
              onNext={handleNextMission}
              canGoNext={missionIndex < missions.length - 1}
              completedCount={completedMissionIds.length}
              evaluation={missionEvaluation}
            />
          ) : null}

          {showQuiz ? (
            <QuizBox
              question={currentQuiz}
              quizIndex={quizIndex}
              total={experiment.quiz.length}
              selectedOption={selectedQuizOption}
              feedback={quizFeedback}
              onSelect={setSelectedQuizOption}
              onCheck={handleCheckQuiz}
              onNext={handleNextQuiz}
              canGoNext={quizIndex < experiment.quiz.length - 1}
            />
          ) : null}

          {showCoach ? (
            <AIExperimentCoach
              experimentId={experiment.id}
              experimentTitle={experiment.title}
              currentState={coachState}
              result={derivedResult as Record<string, unknown>}
              missionHint={currentMission?.hint}
              quizHint={currentQuiz?.hint}
            />
          ) : null}

          {showReport ? (
            <ExperimentReport
              experiment={experiment}
              result={derivedResult}
              selectedValues={selectedValueSummary}
              score={score}
              xp={xp}
              badge={missionBadges[missionBadges.length - 1] ?? experiment.badge}
              missionResults={missionResults}
              quizResults={quizResults}
              onRetry={resetAll}
            />
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
