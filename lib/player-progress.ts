"use client";

import { defaultEquippedItems, defaultOwnedItemIds, shopItems } from "@/lib/shop-items";
import { CustomRewardInput, PlayerProgress, RewardSummary, StandardExperimentRewardInput } from "@/types/player";

const STORAGE_KEY = "ai-virtual-science-lab-player-progress";

const defaultPlayerProgress: PlayerProgress = {
  playerName: "우주탐험 과학자",
  level: 1,
  currentXp: 0,
  totalXp: 0,
  coins: 0,
  completedExperimentIds: [],
  firstClearRewardClaimedIds: [],
  claimedRewardIds: [],
  badges: [],
  ownedItemIds: defaultOwnedItemIds,
  equippedItems: defaultEquippedItems,
};

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getRequiredXpForNextLevel(level: number) {
  return level * 100;
}

export function getPlayerProgress() {
  if (!canUseStorage()) {
    return defaultPlayerProgress;
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPlayerProgress));
    return defaultPlayerProgress;
  }

  try {
    return { ...defaultPlayerProgress, ...JSON.parse(raw) } as PlayerProgress;
  } catch {
    return defaultPlayerProgress;
  }
}

export function savePlayerProgress(progress: PlayerProgress) {
  if (!canUseStorage()) {
    return false;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  window.dispatchEvent(new Event("player-progress-updated"));
  return true;
}

function applyXp(progress: PlayerProgress, addedXp: number) {
  let nextLevel = progress.level;
  let nextCurrentXp = progress.currentXp + addedXp;

  while (nextCurrentXp >= getRequiredXpForNextLevel(nextLevel)) {
    nextCurrentXp -= getRequiredXpForNextLevel(nextLevel);
    nextLevel += 1;
  }

  return {
    level: nextLevel,
    currentXp: nextCurrentXp,
    totalXp: progress.totalXp + addedXp,
  };
}

export function claimStandardExperimentReward(input: StandardExperimentRewardInput) {
  const progress = getPlayerProgress();

  if (progress.claimedRewardIds.includes(input.rewardId)) {
    return {
      progress,
      reward: progress.lastReward,
      alreadyClaimed: true,
    };
  }

  let xpGained = 50;
  let coinsGained = 30;

  if (input.allQuizCorrect) {
    xpGained += 20;
    coinsGained += 20;
  }

  if (input.missionSuccess) {
    xpGained += 30;
    coinsGained += 25;
  }

  const firstClearBonus = !progress.firstClearRewardClaimedIds.includes(input.experimentId);
  if (firstClearBonus) {
    coinsGained += 50;
  }

  const xpResult = applyXp(progress, xpGained);
  const unlockedBadges =
    input.badge && !progress.badges.includes(input.badge) ? [input.badge] : [];

  const reward: RewardSummary = {
    sourceId: input.rewardId,
    sourceTitle: input.experimentTitle,
    xpGained,
    coinsGained,
    badgesUnlocked: unlockedBadges,
    firstClearBonus,
    previousLevel: progress.level,
    newLevel: xpResult.level,
    claimedAt: new Date().toISOString(),
  };

  const nextProgress: PlayerProgress = {
    ...progress,
    level: xpResult.level,
    currentXp: xpResult.currentXp,
    totalXp: xpResult.totalXp,
    coins: progress.coins + coinsGained,
    completedExperimentIds: progress.completedExperimentIds.includes(input.experimentId)
      ? progress.completedExperimentIds
      : [...progress.completedExperimentIds, input.experimentId],
    firstClearRewardClaimedIds: firstClearBonus
      ? [...progress.firstClearRewardClaimedIds, input.experimentId]
      : progress.firstClearRewardClaimedIds,
    claimedRewardIds: [...progress.claimedRewardIds, input.rewardId],
    badges: unlockedBadges.length ? [...progress.badges, ...unlockedBadges] : progress.badges,
    lastReward: reward,
  };

  savePlayerProgress(nextProgress);

  return {
    progress: nextProgress,
    reward,
    alreadyClaimed: false,
  };
}

export function claimCustomReward(input: CustomRewardInput) {
  const progress = getPlayerProgress();

  if (progress.claimedRewardIds.includes(input.rewardId)) {
    return {
      progress,
      reward: progress.lastReward,
      alreadyClaimed: true,
    };
  }

  const firstClearBonus = input.firstClearKey
    ? !progress.firstClearRewardClaimedIds.includes(input.firstClearKey)
    : false;

  const xpResult = applyXp(progress, input.xpGained);
  const unlockedBadges =
    input.badge && !progress.badges.includes(input.badge) ? [input.badge] : [];

  const reward: RewardSummary = {
    sourceId: input.rewardId,
    sourceTitle: input.sourceTitle,
    xpGained: input.xpGained,
    coinsGained: input.coinsGained,
    badgesUnlocked: unlockedBadges,
    firstClearBonus,
    previousLevel: progress.level,
    newLevel: xpResult.level,
    claimedAt: new Date().toISOString(),
  };

  const nextProgress: PlayerProgress = {
    ...progress,
    level: xpResult.level,
    currentXp: xpResult.currentXp,
    totalXp: xpResult.totalXp,
    coins: progress.coins + input.coinsGained,
    firstClearRewardClaimedIds:
      firstClearBonus && input.firstClearKey
        ? [...progress.firstClearRewardClaimedIds, input.firstClearKey]
        : progress.firstClearRewardClaimedIds,
    claimedRewardIds: [...progress.claimedRewardIds, input.rewardId],
    badges: unlockedBadges.length ? [...progress.badges, ...unlockedBadges] : progress.badges,
    lastReward: reward,
  };

  savePlayerProgress(nextProgress);

  return {
    progress: nextProgress,
    reward,
    alreadyClaimed: false,
  };
}

export function updatePlayerName(playerName: string) {
  const progress = getPlayerProgress();
  const next = { ...progress, playerName };
  savePlayerProgress(next);
  return next;
}

export function buyShopItem(itemId: string) {
  const progress = getPlayerProgress();
  const item = shopItems.find((entry) => entry.id === itemId);

  if (!item) {
    return { success: false, message: "아이템을 찾을 수 없습니다." };
  }

  if (progress.ownedItemIds.includes(itemId)) {
    return { success: false, message: "이미 보유 중인 아이템입니다." };
  }

  if (progress.coins < item.price) {
    return { success: false, message: "코인이 부족합니다. 실험을 더 완료해 보세요." };
  }

  const next = {
    ...progress,
    coins: progress.coins - item.price,
    ownedItemIds: [...progress.ownedItemIds, itemId],
  };
  savePlayerProgress(next);
  return { success: true, message: "구매가 완료되었습니다.", progress: next };
}

export function equipShopItem(itemId: string) {
  const progress = getPlayerProgress();
  const item = shopItems.find((entry) => entry.id === itemId);

  if (!item) {
    return { success: false, message: "아이템을 찾을 수 없습니다." };
  }

  if (!progress.ownedItemIds.includes(itemId)) {
    return { success: false, message: "먼저 아이템을 구매해야 합니다." };
  }

  const next = {
    ...progress,
    equippedItems: {
      ...progress.equippedItems,
      [item.category]: itemId,
    },
  };
  savePlayerProgress(next);
  return { success: true, message: "아이템을 착용했습니다.", progress: next };
}
