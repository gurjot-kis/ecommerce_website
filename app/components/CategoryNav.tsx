"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Category } from "@/lib/categories";

type CategoryNavProps = {
  onLoadComplete?: () => void;
};

export default function CategoryNav({ onLoadComplete }: CategoryNavProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch("/api/categories");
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

  return (
    <div className="category-nav">
      <div className="container">
        {!loading &&
          categories.map((category) => (
            <Link
              key={category.category_id}
              href={`/category/${category.category_id}`}
            >
              {category.name}
            </Link>
          ))}
      </div>
    </div>
  );
}
