export type Category = {
  name: string;
  description: string;
  category_image: string;
  category_id: string;
};

export type Pagination = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type CategoriesResponse = {
  success: boolean;
  code: number;
  message: string;
  data: Category[];
  pagination?: Pagination;
};

export type CategoriesListResult = {
  categories: Category[];
  pagination: Pagination | null;
};

export async function fetchCategories(options?: {
  page?: number;
  limit?: number;
}): Promise<CategoriesListResult> {
  const { page = 1, limit = 100 } = options ?? {};

  const baseUrl =
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:3000";

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  const token = process.env.API_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const endpoint = token ? "/api/categories" : "/api/categories/public";
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  const response = await fetch(`${baseUrl}${endpoint}?${query}`, {
    headers,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch categories (${response.status})`);
  }

  const json = (await response.json()) as CategoriesResponse;

  if (!json.success || !Array.isArray(json.data)) {
    throw new Error(json.message || "Invalid categories response");
  }

  return {
    categories: json.data,
    pagination: json.pagination ?? null,
  };
}

export function getUploadUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return path.startsWith("/") ? path : `/${path}`;
}
