import { NextResponse } from "next/server";
import { apiError, requestContext } from "@/lib/api";
import { dateKey } from "@/lib/puzzle";
import { buildTodayPlayerResults } from "@/lib/stats";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { store } = await requestContext(request);
    const today = dateKey();
    const [players, plays] = await Promise.all([
      store.listPlayers(),
      store.listPlays(),
    ]);
    return NextResponse.json({
      today,
      players: buildTodayPlayerResults(players, plays, today),
    });
  } catch (error) {
    return apiError(error);
  }
}
