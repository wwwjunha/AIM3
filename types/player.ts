export type ItemCategory =
  | "outfit"
  | "glasses"
  | "hair"
  | "hat"
  | "gloves"
  | "background"
  | "pet"
  | "effect";

export type EquippedItems = Partial<Record<ItemCategory, string>>;

export interface PlayerProgress {
  playerName: string;
  level: number;
  currentXp: number;
  totalXp: number;
  coins: number;
  completedExperimentIds: string[];
  firstClearRewardClaimedIds: string[];
  claimedRewardIds: string[];
  badges: string[];
  ownedItemIds: string[];
  equippedItems: EquippedItems;
  lastReward?: RewardSummary;
}

export interface RewardSummary {
  sourceId: string;
  sourceTitle: string;
  xpGained: number;
  coinsGained: number;
  badgesUnlocked: string[];
  firstClearBonus: boolean;
  previousLevel: number;
  newLevel: number;
  claimedAt: string;
}

export interface StandardExperimentRewardInput {
  rewardId: string;
  experimentId: string;
  experimentTitle: string;
  badge?: string;
  missionSuccess: boolean;
  allQuizCorrect: boolean;
}

export interface CustomRewardInput {
  rewardId: string;
  sourceTitle: string;
  xpGained: number;
  coinsGained: number;
  badge?: string;
  firstClearKey?: string;
}
