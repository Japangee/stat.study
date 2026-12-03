import { beforeEach, describe, expect, it } from 'vitest';
import {
  SANDBOX_STORAGE_KEY,
  clearSandboxDraft,
  loadSandboxDraft,
  saveSandboxDraft,
} from '@/utils/sandboxStorage';

describe('sandboxStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('saves, loads, and clears per-mission code drafts in localStorage', () => {
    expect(loadSandboxDraft('java-types-memory', 'mission-1')).toBeNull();

    const saved = saveSandboxDraft('java-types-memory', 'mission-1', 'public class Main {}');
    expect(saved).toBe(true);
    expect(loadSandboxDraft('java-types-memory', 'mission-1')).toBe('public class Main {}');
    expect(loadSandboxDraft('java-types-memory', 'mission-2')).toBeNull();

    const cleared = clearSandboxDraft('java-types-memory', 'mission-1');
    expect(cleared).toBe(true);
    expect(loadSandboxDraft('java-types-memory', 'mission-1')).toBeNull();
  });

  it('handles corrupted JSON in localStorage gracefully', () => {
    window.localStorage.setItem(SANDBOX_STORAGE_KEY, '{broken-json');
    expect(loadSandboxDraft('java-types-memory', 'mission-1')).toBeNull();
  });
});
