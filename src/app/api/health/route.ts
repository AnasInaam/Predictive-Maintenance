import { NextResponse } from "next/server";

import { API_BASE_URL } from "@/lib/constants";

export async function GET() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json({ status: "down" }, { status: 503 });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ status: "down" }, { status: 503 });
  }
}
