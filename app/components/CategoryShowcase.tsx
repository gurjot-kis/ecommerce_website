"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Category } from "@/lib/categories";
import { getUploadUrl } from "@/lib/categories";
const SHOWCASE_LIMIT = 5;

type CategoryShowcaseProps = {
  onLoadComplete?: () => void;
};

export default function CategoryShowcase({ onLoadComplete }: CategoryShowcaseProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch(
          `/api/categories?page=1&limit=${SHOWCASE_LIMIT}`
        );
        const json = await response.json();

        if (json.success && Array.isArray(json.data)) {
          setCategories(json.data);
        }
      } catch {
        setCategories([]);
      } finally {
        setLoading(false);
        onLoadComplete?.();
      }
    }

    loadCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const featured = categories[0];
  const smallCategories = categories.slice(1, SHOWCASE_LIMIT);

  return (
    <section className="category-showcase-section section-padding">
      <div className="container">
        <div className="product-section-heading d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <span className="section-badge">Trending Categories</span>
            <h2 className="section-title mb-0">Shop By Lifestyle</h2>
          </div>
          <a href="#" className="view-all-btn">
            View All <i className="bi bi-arrow-right"></i>
          </a>
        </div>

        {!loading && categories.length > 0 && (
          <div className="row g-4">
            {featured && (
              <div className="col-lg-5">
                <Link
                  href={`/category/${featured.category_id}`}
                  className="showcase-large-card"
                >
                  <div className="showcase-image">
                    <img
                      src={getUploadUrl(featured.category_image)}
                      alt={featured.name}
                    />
                  </div>
                  <div className="showcase-overlay"></div>
                  <div className="showcase-content">
                    <span className="showcase-tag">Featured</span>
                    <h3>{featured.name}</h3>
                    <p>
                      {featured.description ||
                        "Discover premium products curated for you."}
                    </p>
                    <div className="showcase-link">
                      Explore Collection <i className="bi bi-arrow-right"></i>
                    </div>
                  </div>
                </Link>
              </div>
            )}

            {smallCategories.length > 0 && (
              <div className="col-lg-7">
                <div className="row g-4">
                  {smallCategories.map((category) => (
                    <div key={category.category_id} className="col-md-6">
                      <Link
                        href={`/category/${category.category_id}`}
                        className="showcase-small-card"
                      >
                        <div className="small-card-image">
                          <img
                            src={getUploadUrl(category.category_image)}
                            alt={category.name}
                          />
                        </div>
                        <div className="small-card-overlay"></div>
                        <div className="small-card-content">
                          <span>Shop Now</span>
                          <h4>{category.name}</h4>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
