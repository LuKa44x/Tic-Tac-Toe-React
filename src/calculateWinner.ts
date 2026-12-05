import type { simbolo } from "./types";

const LINES: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 4, 8],
  [2, 4, 6],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
];

export function calculateWinner(board: (simbolo | "")[]): simbolo | null {
  for (const [a, b, c] of LINES) {
    const first = board[a];
    if (first !== "" && first === board[b] && first === board[c]) {
      return first;
    }
  }
  return null;
}
