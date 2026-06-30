import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const baseUrl =
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:3000";

  try {
    const body = await request.json();

    const response = await fetch(`${baseUrl}/api/public/cart`, {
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
        message: "Unable to add product to cart",
        data: null,
      },
      { status: 500 }
    );
  }
}
