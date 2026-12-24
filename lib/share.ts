import type { Evaluation, LetterState } from "./types";

const SHARE_TILES: Record<LetterState, string> = {
  correct: "🟩",
  present: "🟨",
  absent: "⬜",
};

export function dailyShareText(playerName: string, score: number, evaluations: Evaluation[] = []): string {
  const name = playerName.trim() || "A player";
  const moves = `${score}/6 ${score === 1 ? "move" : "moves"}`;
  const message = `${name} solved today’s Daily Word in ${moves}! See if you can do better!`;
  const grid = evaluations.map(({ states }) => states.map((state) => SHARE_TILES[state]).join("")).join("\n");
  return grid ? `${message}\n\n${grid}` : message;
}

export function iPhoneMessageUrl(playerName: string, score: number, url: string, evaluations: Evaluation[] = []): string {
  const body = `${dailyShareText(playerName, score, evaluations)}\n${url}`;
  return `sms:&body=${encodeURIComponent(body)}`;
}
