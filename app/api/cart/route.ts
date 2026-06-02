import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const baseUrl =
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:3000";

  const authHeader = request.headers.get("authorization");

  if (!authHeader) {
    return NextResponse.json(
      {
        success: false,
        code: 401,
        message: "Authentication required. Please sign in.",
        data: null,
      },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();

    const response = await fetch(`${baseUrl}/api/cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: authHeader,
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
