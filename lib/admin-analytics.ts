import { scienceExperiments } from "@/lib/experiments";
import { adminMockKpiSummary, adminMockNotes, adminMockReports, adminMockShopAnalytics, adminMockStudents } from "@/lib/admin-mock-data";
import {
  deleteStoredSandboxNote,
  getNormalizedStoredNotes,
  getStoredAdminSettings,
  getStoredCoopLogs,
  getStoredPlayerProgress,
  getStoredRawReports,
} from "@/lib/admin-storage";
import { shopItems } from "@/lib/shop-items";
import {
  AdminExperimentAnalytics,
  AdminGradeLevel,
  AdminKpiSummary,
  AdminNoteRecord,
  AdminReportRecord,
  AdminRewardAnalytics,
  AdminSettings,
  AdminShopAnalytics,
  AdminShopItemStatus,
  AdminShopRow,
  AdminStudent,
} from "@/types/admin";

function mapGradeLevel(input: string | undefined): AdminGradeLevel {
  if (input === "high") return "high";
  if (input === "middle") return "middle";
  return "elementary";
}

function getPrimaryStudentName() {
  return getStoredPlayerProgress()?.playerName || adminMockStudents[0].name;
}

export function getReportAnalytics(): AdminReportRecord[] {
  const playerName = getPrimaryStudentName();
  const stored = getStoredRawReports()
    .map((item) => {
      const full = (item.fullReportData ?? {}) as Record<string, unknown>;
      if (!item.reportId || !item.experimentTitle) {
        return null;
      }

      return {
        reportId: String(item.reportId),
        experimentId: String(item.experimentId ?? full.experimentId ?? "unknown"),
        experimentTitle: String(item.experimentTitle),
        studentName: playerName,
        gradeLevel: mapGradeLevel(String(full.gradeLevel ?? "elementary")),
        createdAt: String(item.createdAt ?? new Date().toISOString()),
        score: Number(item.score ?? full.score ?? 0),
        xp: Number(item.xp ?? full.xp ?? 0),
        badge: typeof item.badge === "string" ? item.badge : undefined,
        summary: String(item.summary ?? full.aiSummary ?? ""),
        goal: String(full.goal ?? "실험 목표 기록"),
        variables: Array.isArray(full.variables)
          ? full.variables.map((variable) => ({
              label: String((variable as { label?: string }).label ?? "변수"),
              value: String((variable as { value?: string }).value ?? "-"),
            }))
          : [],
        observation: String(full.observation ?? ""),
        aiSummary: String(full.aiSummary ?? item.summary ?? ""),
        keyConcepts: Array.isArray(full.keyConcepts)
          ? full.keyConcepts.map((concept) => String((concept as { title?: string }).title ?? concept))
          : [],
        quizSummary: String(full.quizSummary ?? ""),
        missionSummary: String(full.missionSummary ?? ""),
        coinsGained: Math.max(30, Number(item.xp ?? 0) - 10),
      } satisfies AdminReportRecord;
    })
    .filter(Boolean) as AdminReportRecord[];

  return stored.length ? stored : adminMockReports;
}

export function getNoteAnalytics(): AdminNoteRecord[] {
  const stored = getNormalizedStoredNotes(getPrimaryStudentName());
  return stored.length ? stored : adminMockNotes;
}

export function getStudentAnalytics(): AdminStudent[] {
  const storedProgress = getStoredPlayerProgress();
  const reports = getReportAnalytics();
  const notes = getNoteAnalytics();
  const coopLogs = getStoredCoopLogs();

  if (!storedProgress) {
    return adminMockStudents;
  }

  const reportIds = reports.filter((report) => report.studentName === storedProgress.playerName).map((report) => report.reportId);
  const noteIds = notes.filter((note) => note.studentName === storedProgress.playerName).map((note) => note.id);
  const averageScore = reports.length ? Math.round(reports.reduce((sum, report) => sum + report.score, 0) / reports.length) : 0;

  const liveStudent: AdminStudent = {
    id: "live-player",
    name: storedProgress.playerName,
    gradeLevel: reports[0]?.gradeLevel ?? "middle",
    level: storedProgress.level,
    xp: storedProgress.totalXp,
    coins: storedProgress.coins,
    completedExperiments: storedProgress.completedExperimentIds.length || reports.length,
    badges: storedProgress.badges,
    averageScore,
    lastActiveAt: storedProgress.lastReward?.claimedAt ?? new Date().toISOString(),
    difficultConcepts: reports.flatMap((report) => report.keyConcepts).slice(0, 2),
    completedExperimentTitles: reports.map((report) => report.experimentTitle).slice(0, 5),
    recentReportIds: reportIds.slice(0, 3),
    recentNoteIds: noteIds.slice(0, 3),
    purchaseHistory: shopItems.filter((item) => storedProgress.ownedItemIds.includes(item.id)).map((item) => item.name).slice(0, 4),
    aiCoachUsageCount: Math.max(2, reports.length * 2 + coopLogs.length),
  };

  return [liveStudent, ...adminMockStudents.filter((student) => student.name !== liveStudent.name)];
}

export function getExperimentAnalytics(): AdminExperimentAnalytics[] {
  const reports = getReportAnalytics();

  return scienceExperiments.map((experiment, index) => {
    const type =
      experiment.simulationType === "sandbox"
        ? "sandbox"
        : experiment.simulationType === "cooperative"
          ? "cooperative"
          : experiment.id.includes("sandbox") || experiment.id.includes("challenge")
            ? "game"
            : "normal";
    const matchedReports = reports.filter((report) => report.experimentId === experiment.id);
    const averageScore = matchedReports.length
      ? Math.round(matchedReports.reduce((sum, report) => sum + report.score, 0) / matchedReports.length)
      : 72 + (index % 5) * 4;

    return {
      id: experiment.id,
      title: experiment.title,
      type,
      gradeLevel: type === "sandbox" || type === "cooperative" ? "all" : experiment.gradeLevel,
      difficulty: experiment.difficulty,
      concept: experiment.concept,
      duration: experiment.duration,
      completedCount: matchedReports.length || 8 + index * 3,
      averageScore,
      quizAccuracy: Math.max(61, Math.min(96, averageScore - 4 + (index % 3) * 3)),
      status: index % 9 === 0 ? "maintenance" : index % 7 === 0 ? "draft" : "public",
    };
  });
}

export function getAdminKpiSummary(): AdminKpiSummary {
  const students = getStudentAnalytics();
  const reports = getReportAnalytics();
  const notes = getNoteAnalytics();
  const experiments = getExperimentAnalytics();

  if (!reports.length && !notes.length) {
    return adminMockKpiSummary;
  }

  const conceptCounts = new Map<string, number>();
  reports.forEach((report) => {
    report.keyConcepts.forEach((concept) => {
      conceptCounts.set(concept, (conceptCounts.get(concept) ?? 0) + 1);
    });
  });

  const popularExperiment = [...experiments].sort((left, right) => right.completedCount - left.completedCount)[0];
  const hardestConcept = [...conceptCounts.entries()].sort((left, right) => right[1] - left[1])[0]?.[0] ?? adminMockKpiSummary.hardestConcept;

  return {
    totalStudents: students.length,
    totalExperimentCompletions: students.reduce((sum, student) => sum + student.completedExperiments, 0),
    totalReports: reports.length,
    totalNotes: notes.length,
    averageScore: Math.round(students.reduce((sum, student) => sum + student.averageScore, 0) / Math.max(students.length, 1)),
    averageXp: Math.round(students.reduce((sum, student) => sum + student.xp, 0) / Math.max(students.length, 1)),
    totalCoinsIssued: students.reduce((sum, student) => sum + student.coins, 0),
    totalShopPurchases: students.reduce((sum, student) => sum + student.purchaseHistory.length, 0),
    mostPopularExperiment: popularExperiment?.title ?? adminMockKpiSummary.mostPopularExperiment,
    hardestConcept,
  };
}

export function getRewardAnalytics(): AdminRewardAnalytics {
  const students = getStudentAnalytics();
  const badgeCounts = new Map<string, number>();

  students.forEach((student) => {
    student.badges.forEach((badge) => {
      badgeCounts.set(badge, (badgeCounts.get(badge) ?? 0) + 1);
    });
  });

  const rows = students.map((student) => ({
    studentId: student.id,
    studentName: student.name,
    level: student.level,
    totalXp: student.xp,
    currentXp: student.xp % 100,
    coins: student.coins,
    badges: student.badges,
    completedExperiments: student.completedExperiments,
    lastRewardAt: student.lastActiveAt,
  }));

  const badgeStats = [...badgeCounts.entries()]
    .map(([badge, count]) => ({ badge, count }))
    .sort((left, right) => right.count - left.count);

  return {
    averageLevel: Number((rows.reduce((sum, row) => sum + row.level, 0) / Math.max(rows.length, 1)).toFixed(1)),
    highestLevel: Math.max(...rows.map((row) => row.level), 1),
    totalXpIssued: rows.reduce((sum, row) => sum + row.totalXp, 0),
    totalCoinsIssued: rows.reduce((sum, row) => sum + row.coins, 0),
    totalBadgesAwarded: rows.reduce((sum, row) => sum + row.badges.length, 0),
    mostEarnedBadge: badgeStats[0]?.badge ?? "기본 배지",
    rows,
    badgeStats,
  };
}

function getRarity(price: number): "basic" | "premium" | "legendary" {
  if (price >= 300) return "legendary";
  if (price >= 100) return "premium";
  return "basic";
}

export function getShopAnalytics(): AdminShopAnalytics {
  const storedProgress = getStoredPlayerProgress();
  const rows: AdminShopRow[] = shopItems.map((item, index) => ({
    id: item.id,
    name: item.name,
    category: item.category,
    rarity: getRarity(item.price),
    price: item.price,
    isDefault: item.price === 0,
    purchaseCount: storedProgress?.ownedItemIds.includes(item.id) ? 1 + (index % 4) : 3 + (index % 7),
    equippedCount: storedProgress?.equippedItems[item.category] === item.id ? 1 : index % 3,
    status: index % 10 === 0 ? "coming-soon" : index % 6 === 0 ? "hidden" : "selling",
    description: item.description,
  }));

  if (!rows.length) {
    return adminMockShopAnalytics;
  }

  return {
    rows,
    totalItems: rows.length,
    defaultItems: rows.filter((row) => row.isDefault).length,
    premiumItems: rows.filter((row) => row.rarity !== "basic").length,
  };
}

export function getAdminSettings(): AdminSettings {
  return getStoredAdminSettings();
}

export function getShopStatusOptions(): Array<{ label: string; value: AdminShopItemStatus }> {
  return [
    { label: "판매 중", value: "selling" },
    { label: "숨김", value: "hidden" },
    { label: "준비 중", value: "coming-soon" },
  ];
}

export { deleteStoredSandboxNote };
