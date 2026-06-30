"use client";

import { useCallback, useEffect, useState } from "react";
import AuthModals from "./components/AuthModals";
import CategoryShowcase from "./components/CategoryShowcase";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import MiniCart from "./components/MiniCart";
import PageLoader from "./components/PageLoader";
import ProductGrid from "./components/ProductGrid";
import { useCart } from "./components/CartProvider";

type HomeLoadingState = {
  categoryNav: boolean;
  banners: boolean;
  showcase: boolean;
  products: boolean;
  products2: boolean;
};

const SECOND_CATEGORY_ID =
  process.env.NEXT_PUBLIC_SECOND_CATEGORY_ID ||
  "50fb2fd0-e4ff-4ad5-8b5e-d13f642e73df";
const SECOND_SUB_CATEGORY_ID =
  process.env.NEXT_PUBLIC_SECOND_SUB_CATEGORY_ID ||
  "4aa4548a-557f-4cd4-b3d9-9633858178cb";

const initialLoadingState: HomeLoadingState = {
  categoryNav: true,
  banners: true,
  showcase: true,
  products: true,
  products2: true,
};

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [pageLoading, setPageLoading] =
    useState<HomeLoadingState>(initialLoadingState);
  const { totalItems } = useCart();

  const isPageLoading = Object.values(pageLoading).some(Boolean);

  const markSectionLoaded = useCallback((section: keyof HomeLoadingState) => {
    setPageLoading((prev) => ({ ...prev, [section]: false }));
  }, []);

  useEffect(() => {
    document.body.classList.toggle("cart-open", isCartOpen);
    return () => {
      document.body.classList.remove("cart-open");
    };
  }, [isCartOpen]);

  useEffect(() => {
    document.body.classList.toggle("page-loading", isPageLoading);
    return () => {
      document.body.classList.remove("page-loading");
    };
  }, [isPageLoading]);

  useEffect(() => {
    const onEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCartOpen(false);
      }
    };

    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const handleCartButtonClick = useCallback(() => {
    if (totalItems > 0) {
      setIsCartOpen(true);
    }
  }, [totalItems]);

  return (
    <>
      <PageLoader show={isPageLoading} />

      <Header
        onCartClick={handleCartButtonClick}
        onCategoryNavLoaded={() => markSectionLoaded("categoryNav")}
      />

      <HeroBanner onLoadComplete={() => markSectionLoaded("banners")} />

      <CategoryShowcase onLoadComplete={() => markSectionLoaded("showcase")} />

      <section className="offer-section section-padding">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4">
              <div className="compact-offer-card offer-blue">
                <div className="offer-pattern"></div>
                <div className="d-flex align-items-center justify-content-between">
                  <div className="offer-content">
                    <span className="mini-badge">Fast Delivery</span>
                    <h4>Free Shipping</h4>
                    <p>On orders above ₹999</p>
                    <a href="#">
                      Shop Now <i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                  <div className="offer-icon">
                    <i className="bi bi-truck"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="compact-offer-card offer-purple">
                <div className="offer-pattern"></div>
                <div className="d-flex align-items-center justify-content-between">
                  <div className="offer-content">
                    <span className="mini-badge">Limited Offer</span>
                    <h4>Flash Deals</h4>
                    <p>Up to 70% off today</p>
                    <a href="#">
                      Explore Deals <i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                  <div className="offer-icon">
                    <i className="bi bi-lightning-charge"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="compact-offer-card offer-orange">
                <div className="offer-pattern"></div>
                <div className="d-flex align-items-center justify-content-between">
                  <div className="offer-content">
                    <span className="mini-badge">Cashback</span>
                    <h4>Rewards Program</h4>
                    <p>Earn cashback on purchases</p>
                    <a href="#">
                      Learn More <i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                  <div className="offer-icon">
                    <i className="bi bi-gift"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductGrid
        onCartOpen={() => setIsCartOpen(true)}
        onLoadComplete={() => markSectionLoaded("products")}
      />

      <ProductGrid
        categoryId={SECOND_CATEGORY_ID}
        subCategoryId={SECOND_SUB_CATEGORY_ID}
        onCartOpen={() => setIsCartOpen(true)}
        onLoadComplete={() => markSectionLoaded("products2")}
      />

      <section className="section-padding bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Why Shop With Us?</h2>
            <p className="section-subtitle">
              Premium shopping experience with faster delivery
            </p>
          </div>
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="bi bi-truck"></i>
                </div>
                <h5>Free Delivery</h5>
                <p className="mb-0">Free shipping on orders above ₹999</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="bi bi-lightning-charge"></i>
                </div>
                <h5>Quick Delivery</h5>
                <p className="mb-0">Get products within 10–30 minutes</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h5>Secure Payment</h5>
                <p className="mb-0">100% secure payment gateway</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="benefit-card">
                <div className="benefit-icon">
                  <i className="bi bi-arrow-repeat"></i>
                </div>
                <h5>Easy Returns</h5>
                <p className="mb-0">Simple 7 day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MiniCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <AuthModals />
    </>
  );
}
