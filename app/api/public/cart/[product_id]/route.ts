import { NextRequest, NextResponse } from "next/server";

const getApiBaseUrl = () =>
  process.env.API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3000";

type RouteContext = {
  params: Promise<{ product_id: string }>;
};

export async function PATCH(request: NextRequest, context: RouteContext) {
  const baseUrl = getApiBaseUrl();
  const { product_id } = await context.params;

  try {
    const body = await request.json();

    const response = await fetch(`${baseUrl}/api/public/cart/${product_id}`, {
      method: "PATCH",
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
        message: "Unable to update cart quantity",
        data: null,
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const baseUrl = getApiBaseUrl();
  const { product_id } = await context.params;

  try {
    const body = await request.json();

    const response = await fetch(`${baseUrl}/api/public/cart/${product_id}`, {
      method: "DELETE",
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
        message: "Unable to remove cart item",
        data: null,
      },
      { status: 500 }
    );
  }
}
