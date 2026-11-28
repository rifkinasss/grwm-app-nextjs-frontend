import { NextResponse } from "next/server";
import { getCurrentProfile } from "@/lib/auth/profile";
import { getSalesRoster } from "@/lib/google-sheets/client";

export async function GET() {
  try {
    const current = await getCurrentProfile();
    if (!current) return NextResponse.json({ error: "Sesi tidak valid." }, { status: 401 });
    if (current.profile.role !== "admin") return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });

    const sales = await getSalesRoster();
    return NextResponse.json({ sales: sales.map(({ dealerCode, hondaId, name, position }) => ({ dealerCode, hondaId, name, position })) }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json({ error: "Data referensi belum tersedia." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
