export type Banner = {
  title: string;
  description: string;
  banner_image: string;
  order_url: string;
  banner_id?: string;
  upload_area?: string;
  status?: number;
};

export type BannersResponse = {
  success: boolean;
  code: number;
  message: string;
  data: Banner[];
};

export async function fetchBanners(
  uploadArea = "website"
): Promise<Banner[]> {
  const baseUrl =
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:3000";

  const response = await fetch(
    `${baseUrl}/api/bannerimg?upload_area=${encodeURIComponent(uploadArea)}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch banners (${response.status})`);
  }

  const json = (await response.json()) as BannersResponse;

  if (!json.success || !Array.isArray(json.data)) {
    throw new Error(json.message || "Invalid banners response");
  }

  return json.data;
}

export function getBannerImageUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return path.startsWith("/") ? path : `/${path}`;
}
