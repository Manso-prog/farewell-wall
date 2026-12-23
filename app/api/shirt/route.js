// GET /api/shirt        → the 10 newest signatures, for the shirt on Home (public)
// GET /api/shirt?all=1  → every signature, for the "All names" page (public)
// Only short names go out ("Aminata K."). Full names and Registration IDs never do.
import { getDb } from "@/lib/db";
import { cleanHand } from "@/lib/validate";
import { shortName } from "@/lib/sample-data";
import { SHIRT_SPACES } from "@/lib/signature";
import { ok, route } from "@/lib/http";

export const dynamic = "force-dynamic";

export const GET = route(async (req) => {
  const all = new URL(req.url).searchParams.get("all") === "1";
  const db = await getDb();
  const rows = await db
    .collection("signouts")
    .find({}, { projection: { name: 1, hand: 1 } })
    .sort({ time: -1 })
    .limit(all ? 1000 : SHIRT_SPACES)
    .toArray();
  // Oldest first, so a new name lands in the next free space on the shirt
  return ok(
    rows.reverse().map((r) => ({
      id: r._id.toString(),
      name: shortName(r.name),
      hand: cleanHand(r.hand),
    })),
  );
});
