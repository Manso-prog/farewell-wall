// DELETE /api/signouts/:id?notes=remove → admin removes a sign-out (typo, or someone used a classmate's ID).
// The Registration ID can then be used to sign out again.
// notes=remove also deletes that person's messages; otherwise they stay as they are.
import { ObjectId } from "mongodb";
import { getDb } from "@/lib/db";
import { ok, fail, route } from "@/lib/http";

export const DELETE = route(
  async (req, { params }) => {
    const { id } = await params;
    if (!ObjectId.isValid(id)) return fail("Sign-out not found.", 404);
    const removeNotes = new URL(req.url).searchParams.get("notes") === "remove";

    const db = await getDb();
    const _id = new ObjectId(id);
    const res = await db.collection("signouts").deleteOne({ _id });
    if (!res.deletedCount) return fail("Sign-out not found.", 404);

    let notesRemoved = 0;
    if (removeNotes) {
      notesRemoved = (await db.collection("notes").deleteMany({ signoutId: _id }))
        .deletedCount;
    }
    return ok({ id, notesRemoved });
  },
  { admin: true },
);
