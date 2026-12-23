// PATCH /api/notes/:id  { hidden: true | false } → admin hides or shows a message
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { ok, fail, route, body } from "@/lib/http";

export const PATCH = route(
  async (req, { params }) => {
    const { id } = await params;
    if (!ObjectId.isValid(id)) return fail("Message not found.", 404);

    const { hidden } = await body(req);
    if (typeof hidden !== "boolean") return fail("hidden must be true or false.");

    const db = await getDb();
    const res = await db
      .collection("notes")
      .updateOne({ _id: new ObjectId(id) }, { $set: { hidden } });
    if (!res.matchedCount) return fail("Message not found.", 404);
    return ok({ id, hidden });
  },
  { admin: true },
);
