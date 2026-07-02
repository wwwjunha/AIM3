import {
  CircuitResult,
  CircuitValues,
  DensityResult,
  DensityValues,
  GeneticsResult,
  GeneticsValues,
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
} from "@/lib/simulation-utils";
import { Mission } from "@/types/mission";

export const scienceMissions: Mission[] = [
  {
    id: "water-steam",
    experimentId: "water-state",
    title: "얼음을 수증기로 바꿔라",
    description: "온도를 올려 물의 상태를 기체까지 변화시키세요.",
    targetText: "온도 100°C 이상, 결과가 수증기 상태",
    rewardXp: 20,
    rewardScore: 20,
    badge: "상태 변화 마스터",
    hint: "가열을 반복하고 온도를 100°C 이상으로 올려보세요.",
    checkMission: (state, result) => {
      const values = state.values as WaterValues;
      const water = result as WaterResult;
      return state.hasRun && values.temperature >= 100 && water.phase === "steam";
    },
  },
  {
    id: "water-ice",
    experimentId: "water-state",
    title: "물을 얼음으로 만들어라",
    description: "온도를 낮춰 물을 고체 상태로 바꾸세요.",
    targetText: "온도 0°C 미만, 결과가 얼음 상태",
    rewardXp: 20,
    rewardScore: 20,
    hint: "냉각 버튼으로 0°C 아래까지 내려가야 합니다.",
    checkMission: (state, result) => {
      const values = state.values as WaterValues;
      const water = result as WaterResult;
      return state.hasRun && values.temperature < 0 && water.phase === "ice";
    },
  },
  {
    id: "magnet-attract",
    experimentId: "magnet-force",
    title: "서로 끌어당기는 자석 조합을 만들어라",
    description: "다른 극을 마주 보게 해서 인력을 만드세요.",
    targetText: "N극과 S극 조합, 결과가 인력",
    rewardXp: 20,
    rewardScore: 20,
    hint: "서로 다른 극끼리 배치해야 합니다.",
    checkMission: (state, result) => {
      const values = state.values as MagnetValues;
      const magnet = result as MagnetResult;
      return state.hasRun && values.leftPole !== values.rightPole && magnet.relationship === "attract";
    },
  },
  {
    id: "magnet-strong-repel",
    experimentId: "magnet-force",
    title: "가장 강한 척력을 만들어라",
    description: "같은 극을 아주 가깝게 두어 가장 강한 밀어내는 힘을 만드세요.",
    targetText: "N-N 또는 S-S, 거리 가까움, 결과가 척력",
    rewardXp: 40,
    rewardScore: 40,
    badge: "자석 전략가",
    hint: "같은 극끼리 두고 거리를 가장 가까움으로 맞춰보세요.",
    checkMission: (state, result) => {
      const values = state.values as MagnetValues;
      const magnet = result as MagnetResult;
      return state.hasRun && values.leftPole === values.rightPole && values.distance === 1 && magnet.relationship === "repel";
    },
  },
  {
    id: "light-45",
    experimentId: "light-reflection",
    title: "반사각 45°를 만들어라",
    description: "입사각을 맞춰 정확한 반사각을 만들어 보세요.",
    targetText: "입사각 45°, 반사각 45°",
    rewardXp: 20,
    rewardScore: 20,
    hint: "입사각과 반사각은 같습니다.",
    checkMission: (state, result) => {
      const light = result as ReflectionResult;
      return state.hasRun && light.incidenceAngle === 45 && light.reflectionAngle === 45;
    },
  },
  {
    id: "circuit-safe-bright",
    experimentId: "electric-circuit",
    title: "전구를 안전하게 밝게 켜라",
    description: "스위치를 켜고, 과부하 없이 충분한 전류를 만드세요.",
    targetText: "스위치 ON, 전류 1A 이상 5A 이하",
    rewardXp: 20,
    rewardScore: 20,
    hint: "전압과 저항을 조절해 전류를 1A 이상으로 맞추세요.",
    checkMission: (state, result) => {
      const values = state.values as CircuitValues;
      const circuit = result as CircuitResult;
      return state.hasRun && values.switchOn && circuit.current >= 1 && circuit.current <= 5;
    },
  },
  {
    id: "circuit-no-overload",
    experimentId: "electric-circuit",
    title: "과부하를 피하라",
    description: "전류를 너무 크게 만들지 않고 회로를 안정적으로 유지하세요.",
    targetText: "전류 5A 이하",
    rewardXp: 20,
    rewardScore: 20,
    hint: "저항을 너무 낮추지 않으면 과부하를 피할 수 있습니다.",
    checkMission: (state, result) => {
      const circuit = result as CircuitResult;
      return state.hasRun && circuit.current <= 5;
    },
  },
  {
    id: "ph-neutral",
    experimentId: "ph-reaction",
    title: "중성 용액을 찾아라",
    description: "pH가 7인 중성 용액을 선택하세요.",
    targetText: "물 선택, pH 7",
    rewardXp: 20,
    rewardScore: 20,
    hint: "여러 용액 중 물이 중성입니다.",
    checkMission: (state, result) => {
      const values = state.values as PHValues;
      const ph = result as PHResult;
      return state.hasRun && values.liquid === "water" && ph.ph === 7;
    },
  },
  {
    id: "ph-acid",
    experimentId: "ph-reaction",
    title: "산성 용액을 찾아라",
    description: "pH 6 이하인 산성 용액을 골라 보세요.",
    targetText: "레몬즙 또는 식초, pH 6 이하",
    rewardXp: 20,
    rewardScore: 20,
    hint: "레몬즙과 식초는 대표적인 산성 용액입니다.",
    checkMission: (state, result) => {
      const values = state.values as PHValues;
      const ph = result as PHResult;
      return state.hasRun && ["lemon", "vinegar"].includes(values.liquid) && ph.ph <= 6;
    },
  },
  {
    id: "density-float",
    experimentId: "density",
    title: "물에 뜨는 물체를 만들어라",
    description: "질량과 부피를 조절해 밀도를 물보다 작게 만드세요.",
    targetText: "밀도 1g/cm³ 미만, 결과가 물에 뜸",
    rewardXp: 20,
    rewardScore: 20,
    hint: "질량을 낮추거나 부피를 키우면 밀도가 작아집니다.",
    checkMission: (state, result) => {
      const density = result as DensityResult;
      return state.hasRun && density.density < 1 && density.buoyancyResult === "float";
    },
  },
  {
    id: "projectile-distance",
    experimentId: "projectile-motion",
    title: "공을 100m 이상 날려라",
    description: "각도와 속도를 조절해 멀리 보내세요.",
    targetText: "수평 도달 거리 100m 이상",
    rewardXp: 40,
    rewardScore: 40,
    badge: "장거리 발사관",
    hint: "속도를 충분히 높이고 각도도 함께 조절해 보세요.",
    checkMission: (state, result) => {
      const projectile = result as ProjectileResult;
      return state.hasRun && projectile.distance >= 100;
    },
  },
  {
    id: "projectile-height",
    experimentId: "projectile-motion",
    title: "최고 높이 30m 이상 도달하라",
    description: "높게 쏘는 조건을 찾아 보세요.",
    targetText: "최고 높이 30m 이상",
    rewardXp: 40,
    rewardScore: 40,
    hint: "속도를 올리고 높은 각도를 주면 최고 높이가 커집니다.",
    checkMission: (state, result) => {
      const projectile = result as ProjectileResult;
      const peakMetric = Number(projectile.metrics[1]?.value.replace("m", "") ?? "0");
      return state.hasRun && peakMetric >= 30;
    },
  },
  {
    id: "reaction-fast",
    experimentId: "reaction-rate",
    title: "빠른 반응을 만들어라",
    description: "온도, 농도, 촉매를 조절해 빠른 반응을 만드세요.",
    targetText: "reactionRate 15 이상, 결과가 빠른 반응",
    rewardXp: 40,
    rewardScore: 40,
    badge: "반응 속도 연구원",
    hint: "온도와 농도를 높이고 촉매를 사용해 보세요.",
    checkMission: (state, result) => {
      const reaction = result as ReactionRateResult;
      return state.hasRun && reaction.rate >= 15 && reaction.classification === "빠른 반응";
    },
  },
  {
    id: "reaction-catalyst",
    experimentId: "reaction-rate",
    title: "촉매 효과를 확인하라",
    description: "촉매를 켠 상태에서 이전보다 반응 속도를 높여 보세요.",
    targetText: "촉매 사용 ON, 이전 실행보다 반응 속도 증가",
    rewardXp: 20,
    rewardScore: 20,
    hint: "촉매를 켜고 다시 실행하면 변화가 보입니다.",
    checkMission: (state, result) => {
      const values = state.values as ReactionRateValues;
      const reaction = result as ReactionRateResult;
      const previous = state.previousRunResult as ReactionRateResult | undefined;
      return state.hasRun && values.catalyst && Boolean(previous) && reaction.rate > (previous?.rate ?? 0);
    },
  },
  {
    id: "genetics-recessive-25",
    experimentId: "genetics",
    title: "열성 형질 확률 25%를 만들어라",
    description: "유전자형 조합을 맞춰 열성 표현형 비율을 25%로 만드세요.",
    targetText: "Aa × Aa, 열성 표현형 25%",
    rewardXp: 40,
    rewardScore: 40,
    badge: "멘델 분석가",
    hint: "부모 A와 B를 모두 Aa로 두면 25%가 나옵니다.",
    checkMission: (state, result) => {
      const values = state.values as GeneticsValues;
      const genetics = result as GeneticsResult;
      return (
        state.hasRun &&
        values.parentA === "Aa" &&
        values.parentB === "Aa" &&
        genetics.phenotypeRatio[1]?.value === 25
      );
    },
  },
];
