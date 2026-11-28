import { NextResponse } from "next/server";
import { getCurrentProfile } from "@/lib/auth/profile";
import { getDealerDirectory } from "@/lib/google-sheets/client";

export async function GET() {
  try {
    if (!(await getCurrentProfile()))
      return NextResponse.json({ error: "Sesi tidak valid." }, { status: 401 });
    return NextResponse.json(
      { dealers: await getDealerDirectory() },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { error: "Data referensi belum tersedia." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
