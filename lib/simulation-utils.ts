import { ExperimentId, SimulationResult, SimulationType } from "@/types/experiment";

export type WaterValues = {
  temperature: number;
  actionLabel: string;
};

export type MagnetValues = {
  leftPole: "N" | "S";
  rightPole: "N" | "S";
  distance: 1 | 2 | 3;
  distanceLabel: "가까움" | "보통" | "멀리";
};

export type LightReflectionValues = {
  incidenceAngle: number;
  mirrorType: "horizontal" | "tilted";
  hasBeam: boolean;
};

export type CircuitValues = {
  voltage: number;
  resistance: number;
  switchOn: boolean;
};

export type PHValues = {
  liquid: "lemon" | "water" | "soap" | "vinegar" | "bakingSoda";
  liquidLabel: string;
};

export type DensityValues = {
  objectType: "wood" | "plastic" | "aluminum" | "iron" | "rubber";
  objectLabel: string;
  mass: number;
  volume: number;
};

export type ProjectileValues = {
  angle: number;
  speed: number;
};

export type ReactionRateValues = {
  temperature: number;
  concentration: number;
  catalyst: boolean;
};

export type GeneticsValues = {
  parentA: "AA" | "Aa" | "aa";
  parentB: "AA" | "Aa" | "aa";
  trait: "peas" | "flowers" | "dogs";
  traitLabel: string;
};

export type WaterResult = SimulationResult & {
  phase: "ice" | "liquid" | "steam";
  phaseLabel: string;
};

export type MagnetResult = SimulationResult & {
  leftPole: "N" | "S";
  rightPole: "N" | "S";
  relationship: "attract" | "repel";
  strength: number;
  strengthLabel: string;
};

export type ReflectionResult = SimulationResult & {
  incidenceAngle: number;
  reflectionAngle: number;
  mirrorType: "horizontal" | "tilted";
  mirrorLabel: string;
  reflectedDirection: string;
};

export type CircuitResult = SimulationResult & {
  current: number;
  brightness: number;
};

export type PHResult = SimulationResult & {
  ph: number;
  stateLabel: string;
  color: string;
};

export type DensityResult = SimulationResult & {
  mass: number;
  volume: number;
  density: number;
  waterDensity: number;
  buoyancyResult: "float" | "neutral" | "sink";
  buoyancyLabel: string;
  objectLabel: string;
};

export type ProjectileResult = SimulationResult & {
  angle: number;
  distance: number;
  pathD: string;
  ballPosition: {
    x: number;
    y: number;
  };
};

export type ReactionRateResult = SimulationResult & {
  rate: number;
  classification: "느린 반응" | "보통 반응" | "빠른 반응";
};

export type GeneticsResult = SimulationResult & {
  parentA: string;
  parentB: string;
  traitLabel: string;
  gametesA: string[];
  gametesB: string[];
  punnettSquare: string[][];
  genotypeRatio: Array<{ label: string; value: number }>;
  phenotypeRatio: Array<{ label: string; value: number }>;
};

const phTable = {
  lemon: { ph: 2, stateLabel: "산성", color: "linear-gradient(180deg, rgba(255,164,94,0.92), rgba(255,96,81,0.8))" },
  vinegar: { ph: 3, stateLabel: "산성", color: "linear-gradient(180deg, rgba(255,178,141,0.92), rgba(255,96,81,0.82))" },
  water: { ph: 7, stateLabel: "중성", color: "linear-gradient(180deg, rgba(123,220,164,0.9), rgba(63,176,118,0.76))" },
  bakingSoda: { ph: 9, stateLabel: "염기성", color: "linear-gradient(180deg, rgba(182,170,255,0.92), rgba(115,90,255,0.8))" },
  soap: { ph: 11, stateLabel: "염기성", color: "linear-gradient(180deg, rgba(167,164,255,0.95), rgba(97,72,255,0.82))" },
} as const;

export const defaultDensityByObject: Record<DensityValues["objectType"], { mass: number; volume: number; label: string }> = {
  wood: { mass: 60, volume: 100, label: "나무" },
  plastic: { mass: 90, volume: 100, label: "플라스틱" },
  aluminum: { mass: 270, volume: 100, label: "알루미늄" },
  iron: { mass: 500, volume: 65, label: "철" },
  rubber: { mass: 110, volume: 100, label: "고무" },
};

const traitMeta = {
  peas: { label: "완두콩 색", dominant: "노란색", recessive: "초록색" },
  flowers: { label: "꽃 색", dominant: "보라색", recessive: "흰색" },
  dogs: { label: "털 길이", dominant: "짧은 털", recessive: "긴 털" },
} as const;

export function getDefaultValues(experimentKey: ExperimentId | SimulationType) {
  switch (experimentKey) {
    case "water-state":
      return { temperature: 20, actionLabel: "대기" } satisfies WaterValues;
    case "magnet-force":
      return { leftPole: "N", rightPole: "S", distance: 2, distanceLabel: "보통" } satisfies MagnetValues;
    case "light-reflection":
      return { incidenceAngle: 45, mirrorType: "horizontal", hasBeam: false } satisfies LightReflectionValues;
    case "electric-circuit":
      return { voltage: 6, resistance: 4, switchOn: true } satisfies CircuitValues;
    case "ph-reaction":
      return { liquid: "water", liquidLabel: "물" } satisfies PHValues;
    case "density":
      return { objectType: "wood", objectLabel: "나무", mass: 60, volume: 100 } satisfies DensityValues;
    case "projectile-motion":
      return { angle: 45, speed: 24 } satisfies ProjectileValues;
    case "reaction-rate":
      return { temperature: 40, concentration: 4, catalyst: false } satisfies ReactionRateValues;
    case "genetics":
      return { parentA: "Aa", parentB: "Aa", trait: "peas", traitLabel: "완두콩 색" } satisfies GeneticsValues;
    default:
      return { temperature: 20, actionLabel: "대기" } satisfies WaterValues;
  }
}

export function deriveWaterResult(values: WaterValues): WaterResult {
  const phase = values.temperature < 0 ? "ice" : values.temperature < 100 ? "liquid" : "steam";
  const phaseLabel = phase === "ice" ? "얼음" : phase === "liquid" ? "물" : "수증기";

  return {
    phase,
    phaseLabel,
    headline: `${phaseLabel} 상태`,
    observation:
      phase === "ice"
        ? "온도가 0°C보다 낮아 물 분자의 움직임이 느려지고 단단한 얼음 상태가 유지됩니다."
        : phase === "liquid"
          ? "0°C 이상 100°C 미만에서는 분자들이 서로 움직이며 액체 물 상태를 유지합니다."
          : "100°C 이상에서는 물이 끓으며 분자 움직임이 매우 활발해져 수증기로 변합니다.",
    formula: "온도 < 0°C: 고체 / 0°C 이상 100°C 미만: 액체 / 100°C 이상: 기체",
    metrics: [
      { label: "현재 온도", value: `${values.temperature}°C` },
      { label: "현재 상태", value: phaseLabel },
      { label: "마지막 조작", value: values.actionLabel },
    ],
    aiContext: `온도 ${values.temperature}°C에서는 물 분자의 움직임이 ${phase === "ice" ? "느려져" : phase === "liquid" ? "적당히 활발해져" : "매우 활발해져"} ${phaseLabel} 상태를 보입니다.`,
    simpleExplanation: `지금 온도에서는 물이 ${phaseLabel}처럼 보입니다.`,
    funExplanation: `물을 작은 친구들로 생각하면, 지금은 ${phase === "ice" ? "꼭 붙어서 얼음 성" : phase === "liquid" ? "살짝 움직이며 헤엄치는 중" : "신나게 날아오르는 중"}이에요.`,
  };
}

export function deriveMagnetResult(values: MagnetValues): MagnetResult {
  const relationship = values.leftPole === values.rightPole ? "repel" : "attract";
  const strength = values.distance === 1 ? 100 : values.distance === 2 ? 65 : 30;
  const strengthLabel = values.distance === 1 ? "강함" : values.distance === 2 ? "보통" : "약함";

  return {
    leftPole: values.leftPole,
    rightPole: values.rightPole,
    relationship,
    strength,
    strengthLabel,
    headline: relationship === "attract" ? "서로 끌어당김" : "서로 밀어냄",
    observation:
      relationship === "attract"
        ? "서로 다른 극이라 자석이 가까워지려는 힘이 생겼습니다."
        : "같은 극이라 자석이 서로 멀어지려는 힘이 생겼습니다.",
    metrics: [
      { label: "왼쪽 자석", value: `${values.leftPole}극` },
      { label: "오른쪽 자석", value: `${values.rightPole}극` },
      { label: "힘의 세기", value: strengthLabel },
    ],
    aiContext: `${values.leftPole}극과 ${values.rightPole}극 조합은 ${relationship === "attract" ? "인력" : "척력"}을 만들고, 거리가 ${values.distanceLabel}이라 힘의 세기는 ${strengthLabel}입니다.`,
    simpleExplanation: relationship === "attract" ? "다른 극끼리는 서로 당겨요." : "같은 극끼리는 서로 밀어요.",
    funExplanation: relationship === "attract" ? "두 자석이 서로 친구 하려고 다가가는 모습이에요." : "두 자석이 서로 공간을 지키려고 밀어내는 모습이에요.",
  };
}

export function calculateReflectionAngle(inputAngle: number, mirrorType: "horizontal" | "tilted") {
  const incidenceAngle = inputAngle;
  const reflectionAngle = inputAngle;
  const mirrorLabel = mirrorType === "horizontal" ? "수평 거울" : "기울어진 거울";
  const reflectedDirection =
    mirrorType === "horizontal"
      ? `${reflectionAngle}° 방향으로 반사`
      : `기울어진 면을 기준으로 ${reflectionAngle}° 반사`;
  const observationText =
    mirrorType === "horizontal"
      ? `수평 거울에서는 입사각 ${incidenceAngle}°와 같은 ${reflectionAngle}°로 빛이 반사됩니다.`
      : `기울어진 거울에서도 거울면의 기준선에 대해 입사각과 반사각은 같고, 전체 방향만 달라집니다.`;

  return {
    incidenceAngle,
    reflectionAngle,
    mirrorType,
    mirrorLabel,
    reflectedDirection,
    observationText,
  };
}

export function deriveLightReflectionResult(values: LightReflectionValues): ReflectionResult {
  const reflection = calculateReflectionAngle(values.incidenceAngle, values.mirrorType);

  return {
    ...reflection,
    headline: "빛 반사 관찰 완료",
    observation: reflection.observationText,
    formula: "입사각 = 반사각",
    metrics: [
      { label: "입사각", value: `${reflection.incidenceAngle}°` },
      { label: "반사각", value: `${reflection.reflectionAngle}°` },
      { label: "거울 상태", value: reflection.mirrorLabel },
    ],
    aiContext: `빛은 거울에 부딪히면 입사각과 같은 크기의 반사각으로 튕겨 나갑니다. 거울의 방향이 달라지면 전체 반사 방향도 함께 달라집니다.`,
    simpleExplanation: `빛은 들어온 각도만큼 다시 튕겨 나가요.`,
    funExplanation: `빛이 거울을 만나 탁 하고 튕기며 똑같은 각도 규칙을 지키는 모습이에요.`,
  };
}

export function deriveCircuitResult(values: CircuitValues): CircuitResult {
  const current = values.switchOn ? Number((values.voltage / values.resistance).toFixed(2)) : 0;
  const brightness = values.switchOn ? Math.min(100, current * 20) : 0;
  const warning = current > 4 ? "전류가 매우 커서 전구가 과열될 수 있습니다." : undefined;

  return {
    current,
    brightness,
    headline: values.switchOn ? "회로가 연결됨" : "회로가 꺼짐",
    observation:
      values.switchOn
        ? `스위치가 켜져 전류 ${current}A가 흐르고, 전구 밝기는 전류 크기에 따라 달라집니다.`
        : "스위치가 꺼져 있어 전류가 흐르지 않고 전구도 꺼진 상태입니다.",
    formula: "V = I × R, 따라서 I = V / R",
    metrics: [
      { label: "전압", value: `${values.voltage}V` },
      { label: "저항", value: `${values.resistance}Ω` },
      { label: "전류", value: `${current}A` },
    ],
    aiContext: values.switchOn
      ? `전압 ${values.voltage}V와 저항 ${values.resistance}Ω을 사용하면 전류는 ${current}A입니다. 전류가 클수록 전구는 더 밝아집니다.`
      : "회로가 열려 있어서 전류가 0A이고, 에너지가 전구로 전달되지 않습니다.",
    simpleExplanation: values.switchOn ? `전기가 ${current}A만큼 흘러서 전구가 켜졌어요.` : "스위치가 꺼져 있어서 전기가 못 지나가요.",
    funExplanation: values.switchOn ? "전기 친구들이 길을 따라 신나게 달려가며 전구를 반짝이게 하고 있어요." : "전기 친구들이 길이 막혀서 출발하지 못한 상태예요.",
    warning,
  };
}

export function derivePHResult(values: PHValues): PHResult {
  const current = phTable[values.liquid];

  return {
    ph: current.ph,
    stateLabel: current.stateLabel,
    color: current.color,
    headline: `${current.stateLabel} 용액`,
    observation: `${values.liquidLabel}의 pH는 ${current.ph}이며, 지시약 색은 ${current.stateLabel}에 맞게 변합니다.`,
    metrics: [
      { label: "선택한 용액", value: values.liquidLabel },
      { label: "pH 값", value: `${current.ph}` },
      { label: "분류", value: current.stateLabel },
    ],
    aiContext: `pH ${current.ph}는 ${current.stateLabel} 범위에 속합니다. 산성은 낮은 pH, 염기성은 높은 pH를 뜻합니다.`,
    simpleExplanation: `${values.liquidLabel}은 ${current.stateLabel} 쪽 용액이에요.`,
    funExplanation: `${values.liquidLabel}이 pH 색깔 옷을 입고 자신이 ${current.stateLabel}이라고 알려주는 모습이에요.`,
  };
}

export function calculateDensity(mass: number, volume: number) {
  const density = Number((mass / volume).toFixed(2));
  const waterDensity = 1;
  const buoyancyResult: "float" | "neutral" | "sink" =
    density < waterDensity ? "float" : density === waterDensity ? "neutral" : "sink";
  const observationText =
    buoyancyResult === "float"
      ? "물보다 밀도가 작아서 물 위에 뜹니다."
      : buoyancyResult === "neutral"
        ? "물과 밀도가 같아 물속 중간쯤에 머뭅니다."
        : "물보다 밀도가 커서 물속으로 가라앉습니다.";

  return {
    mass,
    volume,
    density,
    waterDensity,
    buoyancyResult,
    observationText,
  };
}

export function deriveDensityResult(values: DensityValues): DensityResult {
  const densityData = calculateDensity(values.mass, values.volume);
  const buoyancyLabel =
    densityData.buoyancyResult === "float" ? "물에 뜸" : densityData.buoyancyResult === "neutral" ? "중간에 머묾" : "가라앉음";

  return {
    ...densityData,
    buoyancyLabel,
    objectLabel: values.objectLabel,
    headline: buoyancyLabel,
    observation: `${values.objectLabel}의 질량이 ${values.mass}g이고 부피가 ${values.volume}cm³이면 밀도는 ${densityData.density}g/cm³입니다. ${densityData.observationText}`,
    formula: "density = mass / volume",
    metrics: [
      { label: "질량", value: `${values.mass}g` },
      { label: "부피", value: `${values.volume}cm³` },
      { label: "밀도", value: `${densityData.density}g/cm³` },
    ],
    aiContext: `밀도는 물질이 얼마나 빽빽한지 보여 주는 값입니다. 물의 밀도 1g/cm³보다 작으면 뜨고, 크면 가라앉습니다.`,
    simpleExplanation: `같은 크기라도 더 무거우면 밀도가 커져서 더 잘 가라앉아요.`,
    funExplanation: `${values.objectLabel} 안에 재료 친구들이 얼마나 빽빽하게 모였는지 보는 실험이라고 생각하면 쉬워요.`,
  };
}

export function deriveProjectileResult(values: ProjectileValues): ProjectileResult {
  const g = 9.8;
  const radian = (values.angle * Math.PI) / 180;
  const time = Number(((2 * values.speed * Math.sin(radian)) / g).toFixed(2));
  const height = Number((((values.speed ** 2) * Math.sin(radian) ** 2) / (2 * g)).toFixed(2));
  const distance = Number((((values.speed ** 2) * Math.sin(2 * radian)) / g).toFixed(2));

  const points = Array.from({ length: 24 }, (_, index) => {
    const x = (distance / 23) * index;
    const t = x / (values.speed * Math.cos(radian) || 1);
    const y = values.speed * Math.sin(radian) * t - 0.5 * g * t * t;
    return { x, y: Math.max(0, y) };
  });

  const maxX = Math.max(distance, 1);
  const maxY = Math.max(height, 1);
  const mappedPoints = points.map((point) => ({
    x: 40 + (point.x / maxX) * 520,
    y: 260 - (point.y / maxY) * 180,
  }));

  const pathD = mappedPoints.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  const peakPoint = mappedPoints[Math.floor(mappedPoints.length / 2)] ?? { x: 40, y: 260 };

  return {
    angle: values.angle,
    distance,
    pathD,
    ballPosition: peakPoint,
    headline: "포물선 운동 계산 완료",
    observation: `발사각 ${values.angle}°, 초기 속도 ${values.speed}m/s 조건에서 포물선 궤적이 형성되고, 수평 도달 거리는 ${distance}m입니다.`,
    formula: "비행 시간 = 2v sinθ / g, 최고 높이 = v² sin²θ / 2g, 도달 거리 = v² sin2θ / g",
    metrics: [
      { label: "비행 시간", value: `${time}s` },
      { label: "최고 높이", value: `${height}m` },
      { label: "도달 거리", value: `${distance}m` },
    ],
    aiContext: `발사각과 속도에 따라 수평 운동과 수직 운동이 동시에 결정됩니다. 이번 조건에서는 ${distance}m까지 이동할 수 있습니다.`,
    simpleExplanation: `공을 ${values.angle}°로 ${values.speed}m/s 속도로 쏘면 ${distance}m 정도 날아갑니다.`,
    funExplanation: `공이 공중에서 예쁜 무지개 길을 그리며 ${distance}m까지 날아가는 장면이라고 생각하면 쉬워요.`,
  };
}

export function deriveReactionRateResult(values: ReactionRateValues): ReactionRateResult {
  const temperatureFactor = values.temperature / 20;
  const concentrationFactor = values.concentration;
  const catalystBonus = values.catalyst ? 5 : 0;
  const rate = Number((temperatureFactor + concentrationFactor + catalystBonus).toFixed(2));
  const classification = rate < 8 ? "느린 반응" : rate < 15 ? "보통 반응" : "빠른 반응";

  return {
    rate,
    classification,
    headline: classification,
    observation: `온도 ${values.temperature}°C, 농도 ${values.concentration}단계, 촉매 ${values.catalyst ? "사용" : "미사용"} 조건에서 반응 속도는 ${rate}로 계산됩니다.`,
    formula: "reactionRate = temperature / 20 + concentration + catalystBonus",
    metrics: [
      { label: "온도 요인", value: `${temperatureFactor.toFixed(1)}` },
      { label: "농도 요인", value: `${concentrationFactor}` },
      { label: "최종 반응 속도", value: `${rate}` },
    ],
    aiContext: `${classification}은 입자 충돌이 ${classification === "빠른 반응" ? "매우 활발" : classification === "보통 반응" ? "적당히 활발" : "상대적으로 적은"} 상태라는 뜻입니다.`,
    simpleExplanation: values.catalyst
      ? "촉매가 도와줘서 반응이 더 빨라졌어요."
      : "온도와 농도에 따라 반응 속도가 정해졌어요.",
    funExplanation:
      classification === "빠른 반응"
        ? "입자들이 아주 바쁘게 부딪히며 거품 축제를 여는 모습이에요."
        : classification === "보통 반응"
          ? "입자들이 적당한 속도로 만나며 차분하게 반응하고 있어요."
          : "입자들이 천천히 만나서 반응도 느리게 진행되고 있어요.",
  };
}

function getGametes(genotype: "AA" | "Aa" | "aa") {
  if (genotype === "AA") {
    return ["A", "A"];
  }

  if (genotype === "Aa") {
    return ["A", "a"];
  }

  return ["a", "a"];
}

function normalizeGenotype(a: string, b: string) {
  if (a === "A" && b === "A") {
    return "AA";
  }

  if (a === "a" && b === "a") {
    return "aa";
  }

  return "Aa";
}

export function calculateGenetics(parentA: "AA" | "Aa" | "aa", parentB: "AA" | "Aa" | "aa", trait: GeneticsValues["trait"]) {
  const gametesA = getGametes(parentA);
  const gametesB = getGametes(parentB);
  const punnettSquare = gametesA.map((gameteA) => gametesB.map((gameteB) => normalizeGenotype(gameteA, gameteB)));
  const flat = punnettSquare.flat();
  const genotypeRatio = [
    { label: "AA", value: flat.filter((item) => item === "AA").length * 25 },
    { label: "Aa", value: flat.filter((item) => item === "Aa").length * 25 },
    { label: "aa", value: flat.filter((item) => item === "aa").length * 25 },
  ];
  const dominantCount = flat.filter((item) => item !== "aa").length * 25;
  const recessiveCount = flat.filter((item) => item === "aa").length * 25;
  const phenotypeRatio = [
    { label: `${traitMeta[trait].dominant}`, value: dominantCount },
    { label: `${traitMeta[trait].recessive}`, value: recessiveCount },
  ];
  const observationText = `${parentA}와 ${parentB}를 교배하면 자손 유전자형 비율은 ${genotypeRatio
    .map((item) => `${item.label} ${item.value}%`)
    .join(", ")}이고, 표현형 비율은 ${phenotypeRatio.map((item) => `${item.label} ${item.value}%`).join(", ")}입니다.`;

  return {
    parentA,
    parentB,
    trait,
    traitLabel: traitMeta[trait].label,
    gametesA,
    gametesB,
    punnettSquare,
    genotypeRatio,
    phenotypeRatio,
    observationText,
  };
}

export function deriveGeneticsResult(values: GeneticsValues): GeneticsResult {
  const genetics = calculateGenetics(values.parentA, values.parentB, values.trait);

  return {
    ...genetics,
    headline: "유전 비율 분석 완료",
    observation: genetics.observationText,
    formula: "Aa × Aa의 유전자형 비율은 1 : 2 : 1, 표현형 비율은 3 : 1",
    metrics: [
      { label: "부모 A", value: values.parentA },
      { label: "부모 B", value: values.parentB },
      { label: "형질", value: values.traitLabel },
    ],
    aiContext: `각 부모는 생식세포에 대립유전자 하나씩을 전달합니다. 그래서 두 부모의 조합을 퍼넷 사각형으로 정리하면 자손 비율을 예측할 수 있습니다.`,
    simpleExplanation: `부모가 줄 수 있는 유전자 조각을 네 칸으로 조합해 보면 자손 비율을 알 수 있어요.`,
    funExplanation: `유전자 카드를 섞어 자손에게 나눠 주는 게임처럼 생각하면 퍼넷 사각형이 더 쉬워집니다.`,
  };
}
