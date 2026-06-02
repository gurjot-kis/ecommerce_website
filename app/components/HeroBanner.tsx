"use client";

import { useEffect, useState } from "react";
import type { Banner } from "@/lib/banners";
import { getBannerImageUrl } from "@/lib/banners";

declare global {
  interface Window {
    bootstrap?: {
      Carousel: {
        getInstance: (element: Element) => { dispose: () => void } | null;
        new (
          element: Element,
          options?: { ride?: string }
        ): unknown;
      };
    };
  }
}

export default function HeroBanner() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBanners() {
      try {
        const response = await fetch("/api/banners?upload_area=website");
        const json = await response.json();

        if (json.success && Array.isArray(json.data)) {
          setBanners(json.data);
        }
      } catch {
        setBanners([]);
      } finally {
        setLoading(false);
      }
    }

    loadBanners();
  }, []);

  useEffect(() => {
    if (!banners.length) return;

    const carouselEl = document.getElementById("hero-homeSlider");
    if (!carouselEl || !window.bootstrap?.Carousel) return;

    const existing = window.bootstrap.Carousel.getInstance(carouselEl);
    if (existing) existing.dispose();

    new window.bootstrap.Carousel(carouselEl, { ride: "carousel" });
  }, [banners]);

  return (
    <section className="hero-home-home-section section-padding">
      <div className="container">
        {loading && (
          <div className="hero-home-slider hero-home-banner d-flex align-items-center justify-content-center">
            <p className="text-white mb-0">Loading banners...</p>
          </div>
        )}

        {!loading && banners.length > 0 && (
          <div
            id="hero-homeSlider"
            className="carousel slide hero-home-slider"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              {banners.map((banner, index) => (
                <div
                  key={banner.banner_id ?? index}
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                >
                  <div
                    className="hero-home-banner"
                    style={{
                      backgroundImage: `url('${getBannerImageUrl(banner.banner_image)}')`,
                    }}
                  >
                    <div className="hero-home-content">
                      <h2>{banner.title}</h2>
                      <p>{banner.description}</p>
                      <div className="d-flex gap-3 flex-wrap justify-content-center">
                        <a
                          href={banner.order_url || "#"}
                          className="custom-btn"
                          target={
                            banner.order_url?.startsWith("http")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            banner.order_url?.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                        >
                          Shop Now
                        </a>
                        <a href="#" className="custom-outline-btn">
                          Explore Deals
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {banners.length > 1 && (
              <>
                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#hero-homeSlider"
                  data-bs-slide="prev"
                >
                  <span className="index-slider-arrow">
                    <i className="bi bi-chevron-left"></i>
                  </span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#hero-homeSlider"
                  data-bs-slide="next"
                >
                  <span className="index-slider-arrow">
                    <i className="bi bi-chevron-right"></i>
                  </span>
                </button>
              </>
            )}
          </div>
        )}

        {/* Static fallback — Mega Electronics Sale slide removed per request */}
        {!loading && banners.length === 0 && (
          <div
            id="hero-homeSlider"
            className="carousel slide hero-home-slider"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div
                  className="hero-home-banner"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1542838132-92c53300491e')",
                  }}
                >
                  <div className="hero-home-content">
                    <span className="hero-home-badge">Lightning Fast Delivery</span>
                    <h2>Daily Essentials Delivered in Minutes</h2>
                    <p>
                      Groceries, electronics, fashion, beauty and everything you
                      need in one marketplace.
                    </p>
                    <div className="d-flex gap-3 flex-wrap justify-content-center">
                      <a href="#" className="custom-btn">
                        Shop Now
                      </a>
                      <a href="#" className="custom-outline-btn">
                        Explore Deals
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mega Electronics Sale — commented out
              <div className="carousel-item">
                <div
                  className="hero-home-banner"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9')",
                  }}
                >
                  <div className="hero-home-content">
                    <span className="hero-home-badge">Mega Electronics Sale</span>
                    <h2>Upgrade Your Tech Lifestyle</h2>
                    <p>
                      Discover premium gadgets, smart devices and accessories at
                      unbeatable prices.
                    </p>
                    <div className="d-flex gap-3 flex-wrap justify-content-center">
                      <button type="button" className="custom-btn">
                        Shop Electronics
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              */}

              <div className="carousel-item">
                <div
                  className="hero-home-banner"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1521572163474-6864f9cf17ab')",
                  }}
                >
                  <div className="hero-home-content">
                    <span className="hero-home-badge">Fashion Week Specials</span>
                    <h2>Style That Defines You</h2>
                    <p>
                      Trending outfits, footwear and accessories curated for modern
                      lifestyles.
                    </p>
                    <div className="d-flex gap-3 flex-wrap justify-content-center">
                      <a href="#" className="custom-btn">
                        Shop Now
                      </a>
                      <a href="#" className="custom-outline-btn">
                        Explore Deals
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#hero-homeSlider"
              data-bs-slide="prev"
            >
              <span className="index-slider-arrow">
                <i className="bi bi-chevron-left"></i>
              </span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#hero-homeSlider"
              data-bs-slide="next"
            >
              <span className="index-slider-arrow">
                <i className="bi bi-chevron-right"></i>
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
