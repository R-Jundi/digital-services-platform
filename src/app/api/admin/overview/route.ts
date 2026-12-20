import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import {
  getContactInquiries,
  getDashboardStats,
  getOrders,
} from "@/lib/data";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    stats: getDashboardStats(),
    recentOrders: getOrders().slice(0, 6),
    recentInquiries: getContactInquiries().slice(0, 5),
  });
}
