export const METRIKA_ID = 114759386;

declare global {
  interface Window {
    ym?: (id: number, method: string, ...args: unknown[]) => void;
  }
}

/** Safely dispatches a custom JavaScript goal event to Yandex.Metrika. */
export function reachGoal(
  goal: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || typeof window.ym !== 'function') return;
  try {
    if (params) {
      window.ym(METRIKA_ID, 'reachGoal', goal, params);
    } else {
      window.ym(METRIKA_ID, 'reachGoal', goal);
    }
  } catch {
    // Ignore analytics errors
  }
}
