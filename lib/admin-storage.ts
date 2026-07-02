import { AdminNoteRecord, AdminSettings } from "@/types/admin";
import { PlayerProgress } from "@/types/player";
import { defaultAdminSettings } from "@/lib/admin-mock-data";

const PLAYER_PROGRESS_KEY = "ai-virtual-science-lab-player-progress";
const REPORTS_KEY = "ai-virtual-science-lab-reports";
const SANDBOX_NOTE_KEY = "ai-virtual-science-lab-sandbox-notes";
const COOP_LOG_KEY = "ai-virtual-science-lab-coop-logs";
const ADMIN_SETTINGS_KEY = "ai-virtual-science-lab-admin-settings";

export function canUseAdminStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function readStorageValue<T>(key: string, fallback: T): T {
  if (!canUseAdminStorage()) {
    return fallback;
  }

  const raw = window.localStorage.getItem(key);
  if (!raw) {
    return fallback;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorageValue<T>(key: string, value: T) {
  if (!canUseAdminStorage()) {
    return false;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
  return true;
}

export function getStoredPlayerProgress() {
  return readStorageValue<PlayerProgress | null>(PLAYER_PROGRESS_KEY, null);
}

export function getStoredRawReports() {
  return readStorageValue<Array<Record<string, unknown>>>(REPORTS_KEY, []);
}

export function getStoredSandboxNotes() {
  return readStorageValue<Array<Record<string, unknown>>>(SANDBOX_NOTE_KEY, []);
}

export function getStoredCoopLogs() {
  return readStorageValue<Array<Record<string, unknown>>>(COOP_LOG_KEY, []);
}

export function getStoredAdminSettings() {
  return readStorageValue<AdminSettings>(ADMIN_SETTINGS_KEY, defaultAdminSettings);
}

export function saveStoredAdminSettings(settings: AdminSettings) {
  return writeStorageValue(ADMIN_SETTINGS_KEY, settings);
}

export function getNormalizedStoredNotes(studentName: string): AdminNoteRecord[] {
  return getStoredSandboxNotes().map((note, index) => {
    const savedAt = String(note.savedAt ?? new Date().toISOString());
    const materials = Array.isArray(note.materials) ? note.materials.join(", ") : "기록 없음";
    const title = String(note.title ?? "자유 조합 과학 샌드박스");
    const summary = String(note.summary ?? "샌드박스 실험 메모");

    return {
      id: String(note.id ?? `sandbox-note-${index}`),
      experimentTitle: title,
      studentName,
      createdAt: savedAt,
      updatedAt: savedAt,
      hypothesis: `${materials} 조합에서 변화가 일어날 것으로 예상했습니다.`,
      expectedResult: "재료 조합에 따라 눈에 띄는 반응이 나타날 것으로 예측했습니다.",
      observation: summary,
      interpretation: "재료와 조건의 조합이 반응 결과를 결정했습니다.",
      learnedPoint: "조건을 바꾸면 결과도 크게 달라진다는 점을 배웠습니다.",
      nextTry: "온도 또는 도구를 바꿔 다시 비교해 보고 싶습니다.",
      question: "같은 조합을 다른 온도에서 실행하면 어떤 차이가 날까요?",
      summary,
    };
  });
}

export function deleteStoredSandboxNote(noteId: string) {
  const next = getStoredSandboxNotes().filter((note) => String(note.id ?? "") !== noteId);
  return writeStorageValue(SANDBOX_NOTE_KEY, next);
}
