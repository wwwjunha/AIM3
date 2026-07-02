import { CoachRequest, CoachResponse, ExplanationLevel } from "@/types/ai-coach";

function getLevelTone(level: ExplanationLevel, messages: { elementary: string; middle: string; high: string }) {
  return messages[level];
}

function toNumber(value: unknown) {
  const parsed = Number(String(value ?? "").replace(/[^\d.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function getQuestionKeywordReply(question: string) {
  const text = question.toLowerCase();

  if (text.includes("전구") || text.includes("전류") || text.includes("전압")) {
    return "전기 회로에서는 전압이 크고 저항이 작을수록 전류가 커집니다. 스위치가 켜져 있는지도 함께 확인해 보세요.";
  }

  if (text.includes("멀리") || text.includes("각도") || text.includes("속도")) {
    return "포물선 운동에서는 속도가 커질수록 더 멀리 가고, 45도 근처 각도가 수평 거리 확보에 자주 유리합니다.";
  }

  if (text.includes("뜨") || text.includes("가라앉") || text.includes("밀도")) {
    return "밀도는 질량을 부피로 나눈 값입니다. 물보다 밀도가 작으면 뜨고, 크면 가라앉습니다.";
  }

  if (text.includes("산성") || text.includes("염기성") || text.includes("ph")) {
    return "pH가 7보다 작으면 산성, 7이면 중성, 7보다 크면 염기성입니다. 지시약 색 변화와 함께 보면 더 이해하기 쉬워요.";
  }

  if (text.includes("촉매")) {
    return "촉매는 반응에 필요한 에너지 장벽을 낮춰서 더 빠르게 반응이 일어나도록 도와줍니다.";
  }

  return "좋은 질문이에요. 현재 실험 결과를 다시 관찰하면서 변수 하나만 바꿔보세요.";
}

function getSuggestedActions(experimentId: string, questionType: CoachRequest["questionType"]) {
  const map: Record<string, string[]> = {
    "water-state": ["온도를 100°C 이상으로 올려보세요", "0°C 아래로 내려 얼음 상태도 비교해 보세요", "가열과 냉각을 번갈아 바꿔보세요"],
    "magnet-force": ["다른 극끼리 배치해 보세요", "같은 극을 가까이 두고 척력을 확인해 보세요", "거리를 가장 가까움으로 바꿔보세요"],
    "light-reflection": ["입사각을 45°로 맞춰보세요", "거울 방향을 바꿔 반사 경로를 비교해 보세요", "입사각과 반사각이 같은지 확인해 보세요"],
    "electric-circuit": ["저항을 낮춰 전류 변화를 보세요", "전압을 올리고 과부하 여부를 확인해 보세요", "스위치를 켠 뒤 전류가 흐르는지 보세요"],
    "ph-reaction": ["물을 골라 pH 7을 확인해 보세요", "레몬즙과 식초를 비교해 보세요", "염기성 용액도 함께 관찰해 보세요"],
    density: ["질량을 줄여 밀도를 낮춰보세요", "부피를 키워 물에 뜨는지 보세요", "다른 물체로 비교해 보세요"],
    "projectile-motion": ["각도를 45° 근처로 맞춰보세요", "속도를 높여 도달 거리를 비교해 보세요", "높이를 원하면 각도를 더 키워보세요"],
    "reaction-rate": ["촉매를 켜고 다시 실행해 보세요", "온도를 올려 반응 속도를 비교해 보세요", "농도를 바꿔 빠른 반응 조건을 찾아보세요"],
    genetics: ["부모 유전자형을 Aa × Aa로 바꿔보세요", "표현형 비율이 어떻게 바뀌는지 비교해 보세요", "다른 형질로도 같은 비율이 나오는지 확인해 보세요"],
  };

  const actions = map[experimentId] ?? ["변수 하나만 바꿔서 다시 실행해 보세요"];

  if (questionType === "mission-hint") {
    return actions.slice(0, 2);
  }

  if (questionType === "quiz-hint") {
    return ["결과 패널 수치를 먼저 읽어보세요", "한 번에 하나의 변수만 바꿔 보세요", actions[0]];
  }

  return actions;
}

function getRelatedConcepts(experimentId: string) {
  const map: Record<string, string[]> = {
    "water-state": ["상태 변화", "온도", "분자 운동"],
    "magnet-force": ["자기력", "인력", "척력"],
    "light-reflection": ["입사각", "반사각", "거울"],
    "electric-circuit": ["전압", "전류", "저항"],
    "ph-reaction": ["pH", "산성", "염기성"],
    density: ["밀도", "질량", "부피"],
    "projectile-motion": ["발사각", "속도", "중력"],
    "reaction-rate": ["반응 속도", "촉매", "충돌"],
    genetics: ["유전자형", "표현형", "멘델 법칙"],
  };

  return map[experimentId] ?? ["과학 개념"];
}

function buildExperimentSpecificMessage(request: CoachRequest) {
  const { experimentId, currentState, result, level, questionType } = request;

  switch (experimentId) {
    case "water-state": {
      const temperature = toNumber(currentState.temperature);
      const phase = String(result.phaseLabel ?? result.headline ?? "현재 상태");

      if (questionType === "simple-explanation") {
        return getLevelTone(level, {
          elementary: "물이 아주 뜨거워지면 김처럼 위로 올라가요. 이것이 수증기예요.",
          middle: `온도가 ${temperature}°C이면 물 분자 운동이 커져 ${phase} 상태가 됩니다.`,
          high: `온도 ${temperature}°C에서는 분자 운동 에너지가 커져 상전이가 일어나며 ${phase} 상태가 나타납니다.`,
        });
      }

      return getLevelTone(level, {
        elementary: `지금은 온도가 ${temperature}°C라서 물이 ${phase}이(가) 되었어요.`,
        middle: `현재 온도 ${temperature}°C에서는 물의 상태가 ${phase}로 나타납니다. 온도 변화가 분자 운동을 바꿉니다.`,
        high: `현재 온도 ${temperature}°C는 상태 변화 조건을 결정합니다. 온도가 높아질수록 분자 운동이 커지고 ${phase} 상태로 해석할 수 있습니다.`,
      });
    }
    case "electric-circuit": {
      const voltage = toNumber(currentState.voltage);
      const resistance = toNumber(currentState.resistance);
      const current = toNumber(result.current);
      const switchOn = Boolean(currentState.switchOn);

      if (questionType === "simple-explanation") {
        return getLevelTone(level, {
          elementary: switchOn ? "전기가 길을 따라 흐르면서 전구가 켜져요." : "스위치가 꺼져 있어서 전기가 못 가요.",
          middle: `전압 ${voltage}V, 저항 ${resistance}Ω이라 전류는 ${current}A입니다. 스위치가 ${switchOn ? "켜져" : "꺼져"} 있습니다.`,
          high: `옴의 법칙 I = V/R에 따라 ${voltage} / ${resistance} = ${current}A입니다. 전류가 커질수록 밝아지지만 과전류도 주의해야 합니다.`,
        });
      }

      return getLevelTone(level, {
        elementary: `지금은 전류가 ${current}A 흘러서 전구 상태가 결정돼요.`,
        middle: `전압이 높고 저항이 낮을수록 전류가 많이 흐릅니다. 현재 전류는 ${current}A입니다.`,
        high: `전압 ${voltage}V, 저항 ${resistance}Ω, 스위치 ${switchOn ? "ON" : "OFF"} 상태에서 전류 ${current}A가 흐릅니다. 전구 밝기와 과부하 여부를 함께 봐야 합니다.`,
      });
    }
    case "projectile-motion": {
      const angle = toNumber(currentState.angle);
      const speed = toNumber(currentState.speed);
      const distance = toNumber(result.distance);

      if (questionType === "deep-explanation") {
        return getLevelTone(level, {
          elementary: "공을 비스듬히 던지면 앞으로도 가고 위로도 올라가요.",
          middle: `${angle}°는 거리 확보에 유리한 각도예요. 속도 ${speed}m/s라서 공이 ${distance}m 정도 날아갑니다.`,
          high: `같은 속도에서 45도는 수평 거리 확보에 자주 유리합니다. 초기 속도 ${speed}m/s와 발사각 ${angle}°가 포물선 궤적과 ${distance}m 도달 거리를 만듭니다.`,
        });
      }

      return getLevelTone(level, {
        elementary: `공이 ${distance}m 정도 날아갔어요. 각도와 힘이 중요해요.`,
        middle: `발사각 ${angle}°와 속도 ${speed}m/s 때문에 공이 ${distance}m 이동했습니다.`,
        high: `각도 ${angle}°와 속도 ${speed}m/s의 조합으로 현재 수평 도달 거리는 ${distance}m입니다.`,
      });
    }
    default:
      return getLevelTone(level, {
        elementary: `${request.experimentTitle}의 현재 결과를 보고 있어요. 변수와 결과를 같이 비교해 보세요.`,
        middle: `${request.experimentTitle}의 현재 상태를 기준으로 원인과 결과를 연결해 볼 수 있습니다.`,
        high: `${request.experimentTitle}의 현재 상태를 기반으로 변수 변화와 결과 해석을 함께 검토할 수 있습니다.`,
      });
  }
}

export function getAICoachResponse(request: CoachRequest): CoachResponse {
  const missionHint = String(request.currentState.missionHint ?? "미션 목표에 가장 가까운 조건을 한 번에 하나씩 맞춰보세요.");
  const quizHint = String(request.currentState.quizHint ?? "결과 패널의 핵심 수치를 먼저 읽어보세요.");

  if (request.questionType === "mission-hint") {
    return {
      message: missionHint,
      suggestedActions: getSuggestedActions(request.experimentId, request.questionType),
      relatedConcepts: getRelatedConcepts(request.experimentId),
    };
  }

  if (request.questionType === "quiz-hint") {
    return {
      message: quizHint,
      suggestedActions: getSuggestedActions(request.experimentId, request.questionType),
      relatedConcepts: getRelatedConcepts(request.experimentId),
    };
  }

  if (request.questionType === "suggest-next") {
    return {
      message: "다음에는 변수 하나만 바꿔서 결과가 어떻게 달라지는지 비교해 보세요.",
      suggestedActions: getSuggestedActions(request.experimentId, request.questionType),
      relatedConcepts: getRelatedConcepts(request.experimentId),
    };
  }

  if (request.questionType === "summarize") {
    return {
      message: `${request.experimentTitle}에서는 현재 결과를 통해 ${getRelatedConcepts(request.experimentId).join(", ")} 개념을 함께 확인할 수 있습니다.`,
      suggestedActions: getSuggestedActions(request.experimentId, request.questionType),
      relatedConcepts: getRelatedConcepts(request.experimentId),
    };
  }

  if (request.questionType === "free-question") {
    return {
      message: getQuestionKeywordReply(request.userQuestion ?? ""),
      suggestedActions: getSuggestedActions(request.experimentId, request.questionType),
      relatedConcepts: getRelatedConcepts(request.experimentId),
    };
  }

  return {
    message: buildExperimentSpecificMessage(request),
    suggestedActions: getSuggestedActions(request.experimentId, request.questionType),
    relatedConcepts: getRelatedConcepts(request.experimentId),
  };
}
