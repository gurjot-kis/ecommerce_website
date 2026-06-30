import { NextRequest, NextResponse } from "next/server";

const getApiBaseUrl = () =>
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3000";

export async function POST(request: NextRequest) {
  const baseUrl = getApiBaseUrl();

  try {
    const body = await request.json();

    const response = await fetch(`${baseUrl}/api/login_twilio_otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const json = await response.json();
    return NextResponse.json(json, { status: response.status });
  } catch {
    return NextResponse.json(
      {
        success: false,
        code: 500,
        message: "Failed to send OTP",
        data: null,
      },
      { status: 500 }
    );
  }
}
