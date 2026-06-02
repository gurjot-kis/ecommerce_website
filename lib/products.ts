export type Product = {
  product_id: string;
  name: string;
  description: string;
  shortDescription?: string;
  category_id: string;
  sub_category_id?: string;
  mainImage: string;
  featuredImages?: string[];
  sku?: string;
  status?: string;
  currency: string;
  stock?: number;
  slug?: string;
  stockStatus?: string;
  costPrice?: number;
  sellingPrice: number;
  price: number;
};

export type CategoryInfo = {
  category_id: string;
  name: string;
  description?: string;
  category_image?: string;
};

export type SubCategoryInfo = {
  sub_category_id: string;
  category_id: string;
  name: string;
  description?: string;
  sub_category_image?: string;
};

export type Pagination = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type ProductsListResult = {
  products: Product[];
  category: CategoryInfo | null;
  sub_category: SubCategoryInfo | null;
  pagination: Pagination | null;
};

type ProductsApiResponse = {
  success: boolean;
  code: number;
  message: string;
  data: Product[];
  category?: CategoryInfo | null;
  sub_category?: SubCategoryInfo | null;
  pagination?: Pagination | null;
};

export async function fetchProducts(options: {
  categoryId: string;
  subCategoryId?: string;
  page?: number;
  limit?: number;
}): Promise<ProductsListResult> {
  const { categoryId, subCategoryId, page = 1, limit = 8 } = options;

  const baseUrl =
    process.env.API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:3000";

  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  const url = subCategoryId
    ? `${baseUrl}/api/public/products/category/${categoryId}/sub-category/${subCategoryId}?${query}`
    : `${baseUrl}/api/public/products/category/${categoryId}?${query}`;

  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Failed to fetch products (${response.status})`);
  }

  const json = (await response.json()) as ProductsApiResponse;

  if (!json.success || !Array.isArray(json.data)) {
    throw new Error(json.message || "Invalid products response");
  }

  return {
    products: json.data,
    category: json.category ?? null,
    sub_category: json.sub_category ?? null,
    pagination: json.pagination ?? null,
  };
}

export function getSectionTitle(
  category: CategoryInfo | null,
  subCategory: SubCategoryInfo | null
): string {
  if (subCategory?.name) return subCategory.name;
  if (category?.name) return category.name;
  return "Most popular products";
}

export function formatCurrency(amount: number, currency = "INR"): string {
  const symbol =
    currency === "INR" || currency === "₹" ? "₹" : currency;
  return `${symbol}${amount.toLocaleString("en-IN")}`;
}

export function getProductImageUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return path.startsWith("/") ? path : `/${path}`;
}
