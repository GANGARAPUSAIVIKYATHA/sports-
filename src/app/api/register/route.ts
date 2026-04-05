import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In a real app we would:
    // 1. Process form data
    // const name = formData.get("name");
    // const sport = formData.get("sport");
    // const location = formData.get("location");
    // 2. Save uploaded file to /public/uploads
    // const file = formData.get("payment") as File;
    // 3. Save to database
    
    return NextResponse.json({ success: true, message: "Registration submitted successfully" });
  } catch {
    return NextResponse.json({ success: false, error: "Submission failed" }, { status: 500 });
  }
}
