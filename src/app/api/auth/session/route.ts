import { NextResponse } from "next/server";
import { getCurrentProfile } from "@/lib/auth/profile";

export async function GET() {
  try {
    const current = await getCurrentProfile();
    return NextResponse.json({
      profile: current ? {
        id: current.profile.id,
        role: current.profile.role,
        displayName: current.profile.display_name,
        dealerCode: current.profile.dealer_code,
        positionCode: current.profile.position_code,
      } : null,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Session belum dapat diverifikasi." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
