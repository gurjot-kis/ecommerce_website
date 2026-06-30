import { NextRequest, NextResponse } from "next/server";

const getApiBaseUrl = () =>
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3000";

export async function GET(request: NextRequest) {
  const baseUrl = getApiBaseUrl();
  const authHeader = request.headers.get("authorization");
  const guestId = request.nextUrl.searchParams.get("guest_id");

  if (!authHeader && !guestId) {
    return NextResponse.json(
      {
        success: false,
        code: 400,
        message: "guest_id is required when not logged in",
        data: null,
      },
      { status: 400 }
    );
  }

  try {
    const url = new URL(`${baseUrl}/api/cart`);
    if (guestId) {
      url.searchParams.set("guest_id", guestId);
    }

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        ...(authHeader ? { Authorization: authHeader } : {}),
      },
      cache: "no-store",
    });

    const json = await response.json();
    return NextResponse.json(json, { status: response.status });
  } catch {
    return NextResponse.json(
      {
        success: false,
        code: 500,
        message: "Unable to fetch cart",
        data: null,
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const baseUrl = getApiBaseUrl();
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
