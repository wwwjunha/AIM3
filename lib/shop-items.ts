import { ItemCategory } from "@/types/player";

export type ShopItem = {
  id: string;
  category: ItemCategory;
  name: string;
  description: string;
  price: number;
  accent: string;
  emoji: string;
};

export const shopItems: ShopItem[] = [
  { id: "outfit-basic", category: "outfit", name: "기본 실험복", description: "깔끔한 기본 연구복입니다.", price: 0, accent: "from-slate-200 to-slate-400", emoji: "🧪" },
  { id: "outfit-goldline", category: "outfit", name: "골드 라인 실험복", description: "금색 포인트가 들어간 프리미엄 실험복입니다.", price: 120, accent: "from-[#cda349] to-[#f6df9b]", emoji: "✨" },
  { id: "outfit-blackcoat", category: "outfit", name: "블랙 연구 코트", description: "미래형 연구소 콘셉트의 검은 코트입니다.", price: 200, accent: "from-neutral-700 to-neutral-900", emoji: "🖤" },
  { id: "outfit-space", category: "outfit", name: "우주 과학 수트", description: "특수 연구 임무용 우주 콘셉트 수트입니다.", price: 350, accent: "from-sky-400 to-violet-500", emoji: "🚀" },

  { id: "glasses-basic", category: "glasses", name: "기본 보호안경", description: "실험실 기본 보호안경입니다.", price: 0, accent: "from-slate-100 to-slate-300", emoji: "🥽" },
  { id: "glasses-purple", category: "glasses", name: "퍼플 과학 안경", description: "과학자의 개성을 살리는 보라색 안경입니다.", price: 80, accent: "from-violet-300 to-violet-500", emoji: "🟣" },
  { id: "glasses-gold", category: "glasses", name: "골드 프레임 안경", description: "고급스러운 금색 프레임 안경입니다.", price: 150, accent: "from-[#cda349] to-[#ffe39a]", emoji: "👓" },
  { id: "glasses-ar", category: "glasses", name: "AR 연구 고글", description: "미래형 분석 HUD가 떠오르는 고글입니다.", price: 300, accent: "from-cyan-300 to-blue-500", emoji: "🤖" },

  { id: "hair-basic", category: "hair", name: "기본 헤어", description: "편안한 기본 헤어스타일입니다.", price: 0, accent: "from-zinc-500 to-zinc-700", emoji: "💇" },
  { id: "hair-lab", category: "hair", name: "실험실 스타일 헤어", description: "연구자 분위기를 살린 헤어스타일입니다.", price: 100, accent: "from-amber-300 to-orange-400", emoji: "🧑‍🔬" },
  { id: "hair-genius", category: "hair", name: "천재 과학자 헤어", description: "번쩍이는 아이디어가 떠오를 듯한 스타일입니다.", price: 180, accent: "from-slate-100 to-slate-500", emoji: "⚡" },
  { id: "hair-cyber", category: "hair", name: "사이버 연구 헤어", description: "네온 포인트가 있는 미래형 헤어입니다.", price: 280, accent: "from-fuchsia-400 to-cyan-400", emoji: "🌌" },

  { id: "hat-cap", category: "hat", name: "실험실 캡", description: "가볍게 착용할 수 있는 실험실 모자입니다.", price: 100, accent: "from-slate-300 to-slate-500", emoji: "🧢" },
  { id: "hat-doctor", category: "hat", name: "박사 모자", description: "연구 성과를 자랑하는 박사 모자입니다.", price: 220, accent: "from-neutral-700 to-neutral-900", emoji: "🎓" },
  { id: "hat-space", category: "hat", name: "우주 헬멧", description: "우주 연구원 느낌의 헬멧입니다.", price: 400, accent: "from-cyan-300 to-indigo-500", emoji: "👨‍🚀" },

  { id: "gloves-basic", category: "gloves", name: "기본 장갑", description: "실험용 기본 장갑입니다.", price: 0, accent: "from-slate-100 to-slate-300", emoji: "🧤" },
  { id: "gloves-safe", category: "gloves", name: "안전 실험 장갑", description: "조금 더 튼튼한 실험용 장갑입니다.", price: 90, accent: "from-emerald-300 to-emerald-500", emoji: "🛡️" },
  { id: "gloves-gold", category: "gloves", name: "골드 실험 장갑", description: "프리미엄 느낌의 금색 장갑입니다.", price: 180, accent: "from-[#cda349] to-[#ffe39a]", emoji: "🌟" },

  { id: "background-basic", category: "background", name: "기본 실험실", description: "기본 연구실 배경입니다.", price: 0, accent: "from-neutral-700 to-black", emoji: "🏫" },
  { id: "background-chem", category: "background", name: "화학 실험실", description: "비커와 시험관이 가득한 배경입니다.", price: 150, accent: "from-orange-500 to-rose-500", emoji: "⚗️" },
  { id: "background-space", category: "background", name: "우주 연구소", description: "별과 우주창이 보이는 미래형 연구소입니다.", price: 300, accent: "from-indigo-600 to-slate-950", emoji: "🌠" },
  { id: "background-ai", category: "background", name: "AI 미래 연구소", description: "AI 서버와 네온 패널이 있는 배경입니다.", price: 500, accent: "from-cyan-500 to-blue-900", emoji: "🧠" },

  { id: "pet-robot", category: "pet", name: "미니 로봇", description: "곁에서 도와주는 작은 실험 로봇입니다.", price: 250, accent: "from-slate-300 to-slate-600", emoji: "🤖" },
  { id: "pet-cat", category: "pet", name: "실험실 고양이", description: "호기심 많은 실험실 친구입니다.", price: 300, accent: "from-amber-300 to-orange-500", emoji: "🐱" },
  { id: "pet-ghost", category: "pet", name: "우주 고스트", description: "빛나는 우주 친구가 함께합니다.", price: 350, accent: "from-violet-400 to-indigo-500", emoji: "👾" },

  { id: "effect-gold", category: "effect", name: "금색 반짝임", description: "아바타 주변에 금빛 효과가 생깁니다.", price: 200, accent: "from-yellow-300 to-amber-500", emoji: "✨" },
  { id: "effect-spark", category: "effect", name: "전기 스파크", description: "실험 에너지가 번쩍이는 효과입니다.", price: 300, accent: "from-cyan-300 to-blue-500", emoji: "⚡" },
  { id: "effect-stars", category: "effect", name: "별 궤도", description: "주변에 별 입자가 도는 효과입니다.", price: 450, accent: "from-fuchsia-400 to-violet-500", emoji: "🌟" },
];

export const defaultOwnedItemIds = shopItems.filter((item) => item.price === 0).map((item) => item.id);

export const defaultEquippedItems: Partial<Record<ItemCategory, string>> = {
  outfit: "outfit-basic",
  glasses: "glasses-basic",
  hair: "hair-basic",
  gloves: "gloves-basic",
  background: "background-basic",
};
