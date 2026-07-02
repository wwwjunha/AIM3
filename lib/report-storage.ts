import { ExperimentReport, StoredExperimentReport } from "@/types/report";

const STORAGE_KEY = "ai-virtual-science-lab-reports";

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function getStoredReports() {
  if (!canUseStorage()) {
    return [] as StoredExperimentReport[];
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return [] as StoredExperimentReport[];
  }

  try {
    return JSON.parse(raw) as StoredExperimentReport[];
  } catch {
    return [] as StoredExperimentReport[];
  }
}

export function saveReport(report: ExperimentReport) {
  if (!canUseStorage()) {
    return false;
  }

  const stored = getStoredReports();
  const nextItem: StoredExperimentReport = {
    reportId: report.reportId,
    experimentId: report.experimentId,
    experimentTitle: report.experimentTitle,
    createdAt: report.createdAt,
    score: report.score,
    xp: report.xp,
    badge: report.badge,
    summary: report.aiSummary,
    fullReportData: report,
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([nextItem, ...stored]));
  return true;
}

export function getStoredReportById(reportId: string) {
  return getStoredReports().find((report) => report.reportId === reportId);
}

export function deleteStoredReport(reportId: string) {
  if (!canUseStorage()) {
    return false;
  }

  const filtered = getStoredReports().filter((report) => report.reportId !== reportId);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
}

export function clearStoredReports() {
  if (!canUseStorage()) {
    return false;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  return true;
}
