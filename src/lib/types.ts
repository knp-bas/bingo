// Shapes shared between server and client.

export type RoundStatus = "playing" | "finished";

export interface RoundInfo {
  id: number;
  size: number;
  freeCenter: boolean;
  maxWinners: number;
  maxNumber: number;
  status: RoundStatus;
}

export interface WinnerInfo {
  rank: number;
  name: string;
  /** The number whose call completed the winner's line. */
  winningNumber: number;
}

export interface GameState {
  round: RoundInfo | null;
  calls: number[];
  /** How many of the last `calls` came from the most recent draw (1-4). */
  lastBatch: number;
  /** Present while the draw animation is running. Times are relative to when the state was sent. */
  rolling: { remainingMs: number; durationMs: number; count: number } | null;
  winners: WinnerInfo[];
  playersInRound: number;
  online: number;
}

export interface CardResponse {
  round: RoundInfo | null;
  card: number[][] | null;
  rank: number | null;
}
