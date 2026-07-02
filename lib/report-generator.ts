import { ExperimentReport, ExperimentReportInput } from "@/types/report";

const conceptMap: Record<string, Array<{ title: string; description: string }>> = {
  "water-state": [
    { title: "상태 변화", description: "물질은 온도에 따라 고체, 액체, 기체로 변할 수 있습니다." },
    { title: "끓는점", description: "물은 100°C 부근에서 액체에서 기체로 변합니다." },
    { title: "분자 운동", description: "온도가 높을수록 분자의 움직임이 활발해집니다." },
  ],
  "magnet-force": [
    { title: "자기력", description: "자석 사이에는 밀거나 끌어당기는 힘이 작용합니다." },
    { title: "인력", description: "서로 다른 극은 끌어당깁니다." },
    { title: "척력", description: "같은 극은 서로 밀어냅니다." },
  ],
  "light-reflection": [
    { title: "입사각", description: "빛이 들어오는 각도입니다." },
    { title: "반사각", description: "빛이 튕겨 나가는 각도입니다." },
    { title: "반사의 법칙", description: "입사각과 반사각은 같습니다." },
  ],
  "electric-circuit": [
    { title: "전압", description: "전류를 흐르게 하는 밀어주는 힘입니다." },
    { title: "저항", description: "전류 흐름을 방해하는 정도입니다." },
    { title: "옴의 법칙", description: "전류는 전압을 저항으로 나눈 값으로 해석할 수 있습니다." },
  ],
  "ph-reaction": [
    { title: "pH", description: "용액의 산성, 중성, 염기성을 숫자로 나타냅니다." },
    { title: "산성", description: "pH 7보다 작은 용액입니다." },
    { title: "염기성", description: "pH 7보다 큰 용액입니다." },
  ],
  density: [
    { title: "밀도", description: "질량을 부피로 나눈 값입니다." },
    { title: "질량", description: "물체가 얼마나 무거운지 나타냅니다." },
    { title: "부피", description: "물체가 차지하는 공간의 크기입니다." },
  ],
  "projectile-motion": [
    { title: "발사각", description: "공이 출발할 때의 각도입니다." },
    { title: "초기 속도", description: "공이 처음 출발할 때의 빠르기입니다." },
    { title: "포물선 운동", description: "중력의 영향을 받아 곡선 경로로 움직이는 운동입니다." },
  ],
  "reaction-rate": [
    { title: "반응 속도", description: "화학 반응이 얼마나 빨리 일어나는지 나타냅니다." },
    { title: "촉매", description: "반응을 더 빠르게 도와주는 물질입니다." },
    { title: "충돌 이론", description: "입자가 자주, 강하게 부딪힐수록 반응 속도가 빨라집니다." },
  ],
  genetics: [
    { title: "유전자형", description: "부모에게서 받은 유전 정보의 조합입니다." },
    { title: "표현형", description: "겉으로 보이는 형질의 결과입니다." },
    { title: "멘델의 법칙", description: "유전 형질이 일정한 비율로 나타나는 원리를 설명합니다." },
  ],
};

const recommendationMap: Record<string, string[]> = {
  "water-state": ["빛의 반사 실험", "밀도 측정 실험", "산성과 염기성 실험"],
  "magnet-force": ["전기 회로 실험", "빛의 반사 실험", "밀도 측정 실험"],
  "light-reflection": ["물의 상태 변화 실험", "전기 회로 실험", "포물선 운동 실험"],
  "electric-circuit": ["자석의 성질 실험", "화학 반응 속도 실험", "포물선 운동 실험"],
  "ph-reaction": ["밀도 측정 실험", "화학 반응 속도 실험", "물의 상태 변화 실험"],
  density: ["물의 상태 변화 실험", "산성과 염기성 실험", "포물선 운동 실험"],
  "projectile-motion": ["빛의 반사 실험", "전기 회로 실험", "유전 법칙 시뮬레이션"],
  "reaction-rate": ["산성과 염기성 실험", "전기 회로 실험", "유전 법칙 시뮬레이션"],
  genetics: ["포물선 운동 실험", "화학 반응 속도 실험", "밀도 측정 실험"],
};

function createId() {
  return `report-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function buildVariables(state: Record<string, unknown>) {
  return Object.entries(state)
    .filter(([, value]) => ["string", "number", "boolean"].includes(typeof value))
    .map(([label, value]) => ({
      label,
      value: String(value),
    }));
}

function buildCalculationSummary(result: Record<string, unknown>) {
  const metrics = Array.isArray(result.metrics) ? result.metrics : [];

  if (!metrics.length) {
    return "계산 결과는 관찰 내용을 중심으로 정리되었습니다.";
  }

  return metrics
    .map((metric) => {
      const item = metric as { label?: string; value?: string };
      return `${item.label ?? "결과"} ${item.value ?? "-"}`;
    })
    .join(", ");
}

function buildAiSummary(input: ExperimentReportInput) {
  const aiContext = String(input.result.aiContext ?? "");

  if (aiContext) {
    return aiContext;
  }

  return `${input.experimentTitle}에서는 현재 조작한 변수에 따라 결과가 달라졌고, 이를 통해 ${input.goal}와 관련된 개념을 확인할 수 있었습니다.`;
}

function buildLearnedPoint(input: ExperimentReportInput) {
  const completedMissions = input.missionResults.filter((mission) => mission.completed).length;
  const correctQuizzes = input.quizResults.filter((quiz) => quiz.wasCorrect).length;

  return `이번 실험에서 변수와 결과의 관계를 직접 확인했고, 미션 ${completedMissions}개를 달성했으며 퀴즈 ${correctQuizzes}개를 맞히면서 핵심 개념을 스스로 정리할 수 있었습니다.`;
}

function buildMissionSummary(input: ExperimentReportInput) {
  const completed = input.missionResults.filter((mission) => mission.completed).length;
  const total = input.missionResults.length;

  if (!total) {
    return "이번 실험에는 별도의 미션 기록이 없습니다.";
  }

  return `총 ${total}개의 미션 중 ${completed}개를 달성했습니다.`;
}

function buildQuizSummary(input: ExperimentReportInput) {
  const correct = input.quizResults.filter((quiz) => quiz.wasCorrect).length;
  const total = input.quizResults.length;

  if (!total) {
    return "퀴즈 결과가 아직 없습니다.";
  }

  return `퀴즈 ${total}문제 중 ${correct}문제를 맞혔습니다.`;
}

export function generateExperimentReport(input: ExperimentReportInput): ExperimentReport {
  return {
    reportId: createId(),
    experimentId: input.experimentId,
    experimentTitle: input.experimentTitle,
    createdAt: new Date().toISOString(),
    gradeLevel: input.gradeLevel,
    goal: input.goal,
    variables: buildVariables(input.state),
    observation: String(input.result.observation ?? "관찰 결과가 기록되지 않았습니다."),
    calculationSummary: buildCalculationSummary(input.result),
    aiSummary: buildAiSummary(input),
    keyConcepts: conceptMap[input.experimentId] ?? [{ title: "핵심 개념", description: "현재 실험에서 관찰한 과학 개념을 정리합니다." }],
    learnedPoint: buildLearnedPoint(input),
    missionSummary: buildMissionSummary(input),
    quizSummary: buildQuizSummary(input),
    missionResults: input.missionResults,
    quizResults: input.quizResults,
    score: input.score,
    xp: input.xp,
    badge: input.badge,
    nextRecommendedExperiments: recommendationMap[input.experimentId] ?? ["다른 실험 선택하기"],
  };
}
