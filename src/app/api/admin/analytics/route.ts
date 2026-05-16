import { NextResponse } from "next/server";
import { getAdminAnalytics } from "@/services/admin.service";

export async function GET() {
  try {
    const analytics = await getAdminAnalytics();
    return NextResponse.json(analytics);
  } catch (error) {
    console.error("Admin analytics:", error);
    return NextResponse.json({ error: "Failed to load analytics" }, { status: 500 });
  }
}
