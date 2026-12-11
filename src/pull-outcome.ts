/** Did a session bring the store up to date? Only then may it count as a pull. */

export const pullFailed = (reason: string, opened: boolean) =>
  !opened || reason !== 'idle';

// Allow a busy pull to drain queued messages, but bound both stalls and total runtime.
export function pullDeadline(started: number, lastProgress: number, stallMs: number) {
  return Math.min(started + 5 * 60_000, lastProgress + stallMs);
}

export const RETRY_MS = 2 * 60_000;

export interface PullFailure { reason: string; at: number }

export const FAILURE_HINT =
  'WhatsApp synchronization did not complete. Messages newer than the last successful pull may be missing. Try again later.';
