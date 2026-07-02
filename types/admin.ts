import { ReactNode } from "react";

export type AdminTab =
  | "dashboard"
  | "students"
  | "experiments"
  | "reports"
  | "notes"
  | "rewards"
  | "shop"
  | "settings";

export type AdminGradeLevel = "elementary" | "middle" | "high";
export type AdminExperimentType = "normal" | "game" | "sandbox" | "cooperative";
export type AdminExperimentStatus = "public" | "draft" | "maintenance";
export type AdminShopItemStatus = "selling" | "hidden" | "coming-soon";

export interface AdminStudent {
  id: string;
  name: string;
  gradeLevel: AdminGradeLevel;
  level: number;
  xp: number;
  coins: number;
  completedExperiments: number;
  badges: string[];
  averageScore: number;
  lastActiveAt: string;
  difficultConcepts: string[];
  completedExperimentTitles: string[];
  recentReportIds: string[];
  recentNoteIds: string[];
  purchaseHistory: string[];
  aiCoachUsageCount: number;
}

export interface AdminExperimentAnalytics {
  id: string;
  title: string;
  type: AdminExperimentType;
  gradeLevel: AdminGradeLevel | "all";
  difficulty: string;
  concept: string;
  duration: string;
  completedCount: number;
  averageScore: number;
  quizAccuracy: number;
  status: AdminExperimentStatus;
}

export interface AdminKpiSummary {
  totalStudents: number;
  totalExperimentCompletions: number;
  totalReports: number;
  totalNotes: number;
  averageScore: number;
  averageXp: number;
  totalCoinsIssued: number;
  totalShopPurchases: number;
  mostPopularExperiment: string;
  hardestConcept: string;
}

export interface AdminReportRecord {
  reportId: string;
  experimentId: string;
  experimentTitle: string;
  studentName: string;
  gradeLevel: AdminGradeLevel;
  createdAt: string;
  score: number;
  xp: number;
  badge?: string;
  summary: string;
  goal: string;
  variables: Array<{ label: string; value: string }>;
  observation: string;
  aiSummary: string;
  keyConcepts: string[];
  quizSummary: string;
  missionSummary: string;
  coinsGained: number;
}

export interface AdminNoteRecord {
  id: string;
  experimentTitle: string;
  studentName: string;
  createdAt: string;
  updatedAt: string;
  hypothesis: string;
  expectedResult: string;
  observation: string;
  interpretation: string;
  learnedPoint: string;
  nextTry: string;
  question: string;
  summary: string;
}

export interface AdminRewardRow {
  studentId: string;
  studentName: string;
  level: number;
  totalXp: number;
  currentXp: number;
  coins: number;
  badges: string[];
  completedExperiments: number;
  lastRewardAt: string;
}

export interface AdminRewardAnalytics {
  averageLevel: number;
  highestLevel: number;
  totalXpIssued: number;
  totalCoinsIssued: number;
  totalBadgesAwarded: number;
  mostEarnedBadge: string;
  rows: AdminRewardRow[];
  badgeStats: Array<{ badge: string; count: number }>;
}

export interface AdminShopRow {
  id: string;
  name: string;
  category: string;
  rarity: "basic" | "premium" | "legendary";
  price: number;
  isDefault: boolean;
  purchaseCount: number;
  equippedCount: number;
  status: AdminShopItemStatus;
  description: string;
}

export interface AdminShopAnalytics {
  rows: AdminShopRow[];
  totalItems: number;
  defaultItems: number;
  premiumItems: number;
}

export interface AdminSettings {
  serviceName: string;
  defaultStudentName: string;
  defaultExperimentXp: number;
  defaultExperimentCoins: number;
  firstCompletionBonusCoins: number;
  levelFormula: string;
  showAdminBanner: boolean;
  useMockData: boolean;
}

export interface AdminNavItem {
  id: AdminTab;
  label: string;
  description: string;
}

export interface AdminTableFilterOption {
  label: string;
  value: string;
}

export interface AdminTableFilter {
  key: string;
  label: string;
  value: string;
  options: AdminTableFilterOption[];
  onChange: (value: string) => void;
}

export interface AdminTableSortOption {
  label: string;
  value: string;
}

export interface AdminDetailItem {
  label: string;
  value: ReactNode;
}
