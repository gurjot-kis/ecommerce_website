import { fetchCategories } from "@/lib/categories";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const page = Number(request.nextUrl.searchParams.get("page") || "1");
  const limit = Number(request.nextUrl.searchParams.get("limit") || "100");

  try {
    const { categories, pagination } = await fetchCategories({ page, limit });
    return NextResponse.json({
      success: true,
      code: 200,
      message: "Categories fetched successfully",
      data: categories,
      pagination,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to fetch categories";

    return NextResponse.json(
      {
        success: false,
        code: 500,
        message,
        data: [],
      },
      { status: 500 }
    );
  }
}
