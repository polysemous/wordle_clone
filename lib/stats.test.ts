import { describe, expect, it } from "vitest";
import { buildTodayPlayerResults, calculateStats } from "./stats";
import type { Play, Player } from "./types";

const play = (overrides: Partial<Play>): Play => ({
  id: crypto.randomUUID(),
  userId: "one",
  userName: "Player",
  puzzleKey: "2026-07-01",
  mode: "daily",
  counted: true,
  status: "won",
  guesses: ["faith"],
  evaluations: [],
  score: 1,
  startedAt: "2026-07-01T12:00:00.000Z",
  completedAt: "2026-07-01T12:01:00.000Z",
  ...overrides,
});

describe("calculateStats", () => {
  it("counts abandoned games as six in the rated average", () => {
    const stats = calculateStats([
      play({ score: 2 }),
      play({ puzzleKey: "2026-07-02", status: "abandoned", score: 6 }),
      play({ puzzleKey: "2026-07-03", counted: false, score: 1 }),
    ]);
    expect(stats.averageScore).toBe(4);
    expect(stats.countedGames).toBe(2);
    expect(stats.practiceGames).toBe(1);
  });
});

describe("buildTodayPlayerResults", () => {
  it("shows the full roster with today's counted result only", () => {
    const players: Player[] = [
      { id: "one", displayName: "Ada", joinedAt: "2026-01-01T00:00:00.000Z" },
      { id: "two", displayName: "Ben", joinedAt: "2026-01-01T00:00:00.000Z" },
      { id: "three", displayName: "Cam", joinedAt: "2026-01-01T00:00:00.000Z" },
    ];
    const results = buildTodayPlayerResults(players, [
      play({ userId: "one", puzzleKey: "2026-07-21", score: 3 }),
      play({ userId: "two", puzzleKey: "2026-07-21", status: "lost", score: 6 }),
      play({ userId: "three", puzzleKey: "2026-07-21", counted: false, score: 1 }),
      play({ userId: "one", puzzleKey: "2026-07-20", score: 1 }),
    ], "2026-07-21");

    expect(results).toEqual([
      { playerId: "one", displayName: "Ada", status: "won", score: 3 },
      { playerId: "two", displayName: "Ben", status: "lost", score: 6 },
      { playerId: "three", displayName: "Cam", status: "not-played", score: null },
    ]);
  });
});
