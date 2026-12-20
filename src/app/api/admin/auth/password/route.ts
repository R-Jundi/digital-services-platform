import { NextResponse } from "next/server";
import { z } from "zod";
import {
  authenticateAdmin,
  getCurrentAdmin,
  updateAdminPassword,
} from "@/lib/auth";

const Schema = z.object({
  currentPassword: z.string().min(4),
  newPassword: z.string().min(8),
});

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "New password must be at least 8 characters." },
      { status: 400 }
    );
  }
  if (!authenticateAdmin(admin.email, parsed.data.currentPassword)) {
    return NextResponse.json(
      { error: "Current password is incorrect." },
      { status: 400 }
    );
  }
  updateAdminPassword(admin.id, parsed.data.newPassword);
  return NextResponse.json({ ok: true });
}
