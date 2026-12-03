export const SANDBOX_STORAGE_KEY = 'stat_study_hub_sandbox_v1';

type SandboxDraftMap = Record<string, string>;

function isPlainStringMap(value: unknown): value is SandboxDraftMap {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  return Object.values(value).every((entry) => typeof entry === 'string');
}

function buildMissionKey(topicId: string, missionId: string): string {
  return `${topicId}::${missionId}`;
}

export function loadAllSandboxDrafts(): SandboxDraftMap {
  if (typeof window === 'undefined' || !window.localStorage) {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(SANDBOX_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return isPlainStringMap(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function loadSandboxDraft(topicId: string, missionId: string): string | null {
  const drafts = loadAllSandboxDrafts();
  const key = buildMissionKey(topicId, missionId);
  return typeof drafts[key] === 'string' ? drafts[key] : null;
}

export function saveSandboxDraft(topicId: string, missionId: string, code: string): boolean {
  if (typeof window === 'undefined' || !window.localStorage) {
    return false;
  }
  try {
    const drafts = loadAllSandboxDrafts();
    drafts[buildMissionKey(topicId, missionId)] = code;
    window.localStorage.setItem(SANDBOX_STORAGE_KEY, JSON.stringify(drafts));
    return true;
  } catch {
    return false;
  }
}

export function clearSandboxDraft(topicId: string, missionId: string): boolean {
  if (typeof window === 'undefined' || !window.localStorage) {
    return false;
  }
  try {
    const drafts = loadAllSandboxDrafts();
    delete drafts[buildMissionKey(topicId, missionId)];
    window.localStorage.setItem(SANDBOX_STORAGE_KEY, JSON.stringify(drafts));
    return true;
  } catch {
    return false;
  }
}
