import { fetchBanners } from "@/lib/banners";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const uploadArea =
    request.nextUrl.searchParams.get("upload_area") || "website";

  try {
    const banners = await fetchBanners(uploadArea);
    return NextResponse.json({
      success: true,
      code: 200,
      message: "Active banners fetched successfully",
      data: banners,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to fetch banners";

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
