import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    // In a real app we would update the database here
    // based on data
    
    return NextResponse.json({ success: true, message: "Coach added successfully" });
  } catch {
    return NextResponse.json({ success: false, error: "Action failed" }, { status: 500 });
  }
}
