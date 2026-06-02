"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Category } from "@/lib/categories";

export default function FooterCategories() {
  const [categories, setCategories] = useState<Category[]>([]);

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
      }
    }

    loadCategories();
  }, []);

  return (
    <div className="col-lg-2 col-md-4">
      <h5 className="footer-title">Categories</h5>
      <div className="footer-links">
        {categories.map((category) => (
          <Link key={category.category_id} href={`/category/${category.category_id}`}>
            {category.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
