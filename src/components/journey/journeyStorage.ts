import { checkSaathiPromptSafety } from "@/lib/saathiSafety";
import { CitizenJourney, SaathiSourceCitation } from "@/types/saathiAi";

export const JOURNEY_STORAGE_KEY = "sarkaar_saathi_active_journey_v1";
const JOURNEY_STORAGE_EVENT = "sarkaar-saathi-journey-updated";

export interface FollowUpBubble {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: SaathiSourceCitation[];
  verificationNote?: string;
}

export interface PersistedJourneyPayload {
  journey: CitizenJourney;
  completedStepIds: string[];
  followUps: FollowUpBubble[];
}

let idCounter = 0;

/**
 * Generates collision-free client message IDs independent of array length closures.
 */
export function createUniqueMessageId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

export function subscribeToJourneyStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(JOURNEY_STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(JOURNEY_STORAGE_EVENT, callback);
  };
}

export function readPersistedJourneyJson(): string {
  try {
    return window.localStorage.getItem(JOURNEY_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function parsePersistedJourneyJson(
  rawJson: string
): PersistedJourneyPayload | null {
  if (!rawJson) return null;
  try {
    const parsed = JSON.parse(rawJson) as PersistedJourneyPayload;
    if (
      parsed?.journey?.steps?.length > 0 &&
      Array.isArray(parsed.completedStepIds) &&
      Array.isArray(parsed.followUps)
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function readPersistedJourney(): PersistedJourneyPayload | null {
  return parsePersistedJourneyJson(readPersistedJourneyJson());
}

export function writePersistedJourney(
  payload: PersistedJourneyPayload | null
): void {
  try {
    if (!payload) {
      window.localStorage.removeItem(JOURNEY_STORAGE_KEY);
    } else {
      // Never persist if objective triggers PII/safety detector
      if (checkSaathiPromptSafety(payload.journey.objective).blocked) {
        return;
      }
      window.localStorage.setItem(JOURNEY_STORAGE_KEY, JSON.stringify(payload));
    }
    window.dispatchEvent(new Event(JOURNEY_STORAGE_EVENT));
  } catch {
    // Ignore storage quota or private browsing errors cleanly
  }
}

/**
 * Atomically reads the latest persisted state from localStorage before applying
 * a state transform, preventing stale async closures from overwriting concurrent toggles.
 */
export function updatePersistedJourney(
  updater: (
    current: PersistedJourneyPayload | null
  ) => PersistedJourneyPayload | null
): void {
  const latest = readPersistedJourney();
  const next = updater(latest);
  writePersistedJourney(next);
}
