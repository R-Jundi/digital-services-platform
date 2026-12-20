import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getContactInquiries } from "@/lib/data";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ inquiries: getContactInquiries() });
}
