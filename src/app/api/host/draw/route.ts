import { startDraw } from "@/lib/server/game";
import { body, handle } from "@/lib/server/http";

export const POST = handle(
  async (req) => {
    const { count } = await body<{ count: number }>(req);
    startDraw(count === undefined ? 1 : Number(count));
  },
  { host: true },
);
