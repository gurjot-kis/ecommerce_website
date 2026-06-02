"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type {
  CategoryInfo,
  Pagination,
  Product,
  SubCategoryInfo,
} from "@/lib/products";
import {
  formatCurrency,
  getProductImageUrl,
  getSectionTitle,
} from "@/lib/products";
import { addToCart, openLoginModal } from "@/lib/cart";

type ProductGridProps = {
  categoryId?: string;
  subCategoryId?: string;
  onCartOpen?: () => void;
};

const DEFAULT_CATEGORY_ID =
  process.env.NEXT_PUBLIC_DEFAULT_CATEGORY_ID ||
  "30ec6aec-d215-4857-8dcd-4c793c9559ae";
const DEFAULT_SUB_CATEGORY_ID =
  process.env.NEXT_PUBLIC_DEFAULT_SUB_CATEGORY_ID ||
  "6a8cf9df-3cf1-47d0-9e5f-72c4132755d2";
const PAGE_LIMIT = 8;

export default function ProductGrid({
  categoryId = DEFAULT_CATEGORY_ID,
  subCategoryId = DEFAULT_SUB_CATEGORY_ID,
  onCartOpen,
}: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<CategoryInfo | null>(null);
  const [subCategory, setSubCategory] = useState<SubCategoryInfo | null>(null);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [addingId, setAddingId] = useState<string | null>(null);

  const sectionTitle = getSectionTitle(category, subCategory);

  const loadProducts = useCallback(
    async (pageNum: number, append = false) => {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      try {
        const params = new URLSearchParams({
          category_id: categoryId,
          page: String(pageNum),
          limit: String(PAGE_LIMIT),
        });

        if (subCategoryId) {
          params.set("sub_category_id", subCategoryId);
        }

        const response = await fetch(`/api/products?${params.toString()}`);
        const json = await response.json();

        if (json.success && Array.isArray(json.data)) {
          setProducts((prev) =>
            append ? [...prev, ...json.data] : json.data
          );
          setCategory(json.category ?? null);
          setSubCategory(json.sub_category ?? null);
          setPagination(json.pagination ?? null);
          setPage(pageNum);
        } else if (!append) {
          setProducts([]);
          setCategory(null);
          setSubCategory(null);
          setPagination(null);
        }
      } catch {
        if (!append) {
          setProducts([]);
          setCategory(null);
          setSubCategory(null);
          setPagination(null);
        }
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [categoryId, subCategoryId]
  );

  useEffect(() => {
    loadProducts(1, false);
  }, [loadProducts]);

  async function handleAddToCart(productId: string) {
    setAddingId(productId);

    try {
      await addToCart(productId, "1");
      onCartOpen?.();
    } catch (error) {
      const err = error as Error & { status?: number };

      if (err.status === 401) {
        openLoginModal();
      } else {
        alert(err.message || "Unable to add product to cart");
      }
    } finally {
      setAddingId(null);
    }
  }

  function handleLoadMore() {
    if (pagination?.hasNextPage) {
      loadProducts(page + 1, true);
    }
  }

  return (
    <section className="popular-products section-padding">
      <div className="container">
        <div className="popular-products-wrapper product-section-heading d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <h2 className="section-title mb-0">
              {loading && !category && !subCategory
                ? "Loading..."
                : sectionTitle}
            </h2>
          </div>
          <a href="#" className="view-all-btn">
            View All <i className="bi bi-arrow-right"></i>
          </a>
        </div>

        {loading && (
          <p className="text-center text-muted">Loading products...</p>
        )}

        {!loading && products.length === 0 && (
          <p className="text-center text-muted">No products found.</p>
        )}

        <div className="row g-4">
          {!loading &&
            products.map((product) => (
              <div key={product.product_id} className="col-xl-3 col-lg-4 col-md-6">
                <div className="product-card">
                  <div className="product-image">
                    <Link href={`/product/${product.product_id}`}>
                      <img
                        src={getProductImageUrl(product.mainImage)}
                        alt={product.name}
                      />
                    </Link>
                  </div>
                  <div className="product-content">
                    <h5 className="product-title">{product.name}</h5>
                    <div className="product-rating">{product.description}</div>
                    <div className="product-price">
                      <div className="new-price">
                        {formatCurrency(product.sellingPrice, product.currency)}
                      </div>
                      {product.price > product.sellingPrice && (
                        <div className="old-price">
                          {formatCurrency(product.price, product.currency)}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      className="custom-btn-border"
                      disabled={addingId === product.product_id}
                      onClick={() => handleAddToCart(product.product_id)}
                    >
                      <i className="bi bi-cart-plus me-1"></i>
                      {addingId === product.product_id
                        ? "Adding..."
                        : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </div>
            ))}

          {!loading && pagination?.hasNextPage && (
            <div className="load-more-btn">
              <button
                type="button"
                className="custom-btn"
                disabled={loadingMore}
                onClick={handleLoadMore}
              >
                {loadingMore ? "Loading..." : "Load More"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
