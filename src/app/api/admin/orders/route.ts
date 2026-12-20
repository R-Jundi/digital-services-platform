import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { getOrders, getOrderTransactions } from "@/lib/data";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const orders = getOrders().map((order) => ({
    ...order,
    transactions: getOrderTransactions(order.id),
  }));
  return NextResponse.json({ orders });
}
