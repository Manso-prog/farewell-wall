// GET    /api/admin/session → am I logged in?
// POST   /api/admin/session { password } → log in
// DELETE /api/admin/session → log out (Lock)
import { passwordMatches, startAdminSession, endAdminSession, isAdmin } from "@/lib/auth";
import { ok, fail, body } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET() {
  return ok({ admin: await isAdmin() });
}

export async function POST(req) {
  const { password } = await body(req);
  if (!passwordMatches(password)) {
    // small delay makes guessing many passwords slow
    await new Promise((r) => setTimeout(r, 600));
    return fail("That password isn't right. Try again.", 401);
  }
  await startAdminSession();
  return ok({ admin: true });
}

export async function DELETE() {
  await endAdminSession();
  return ok({ admin: false });
}
