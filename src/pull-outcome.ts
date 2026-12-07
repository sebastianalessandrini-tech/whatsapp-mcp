/** Did a session bring the store up to date? Only then may it count as a pull. */

export const pullFailed = (reason: string, opened: boolean) =>
  !opened || reason !== 'idle';

export const RETRY_MS = 2 * 60_000;

export interface PullFailure { reason: string; at: number }

export const FAILURE_HINT =
  'WhatsApp synchronization did not complete. Messages newer than the last successful pull may be missing. Try again later.';
