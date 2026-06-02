import { fetchProducts } from "@/lib/products";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const categoryId = request.nextUrl.searchParams.get("category_id");
  const subCategoryId = request.nextUrl.searchParams.get("sub_category_id");
  const page = Number(request.nextUrl.searchParams.get("page") || "1");
  const limit = Number(request.nextUrl.searchParams.get("limit") || "8");

  if (!categoryId) {
    return NextResponse.json(
      {
        success: false,
        code: 400,
        message: "category_id is required",
        data: [],
      },
      { status: 400 }
    );
  }

  try {
    const result = await fetchProducts({
      categoryId,
      subCategoryId: subCategoryId || undefined,
      page,
      limit,
    });

    return NextResponse.json({
      success: true,
      code: 200,
      message: subCategoryId
        ? "Sub-category products fetched successfully"
        : "Category products fetched successfully",
      data: result.products,
      category: result.category,
      sub_category: result.sub_category,
      pagination: result.pagination,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to fetch products";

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
