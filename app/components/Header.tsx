"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../components/AuthProvider";
import { openLoginModal } from "@/lib/auth";
import { useCart } from "./CartProvider";
import CategoryNav from "./CategoryNav";

type HeaderProps = {
  onCartClick: () => void;
  onCategoryNavLoaded?: () => void;
};

export default function Header({ onCartClick, onCategoryNavLoaded }: HeaderProps) {
  const { cartLoading, totalItems } = useCart();
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();
  const hasCartItems = !cartLoading && totalItems > 0;

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <>
      <header className="main-header">
        <div className="container">
          <div className="row align-items-center position-relative header-wrapper">
            <div className="col-lg-4 col-md-4">
              <div className="d-flex align-items-center gap-3">
                <Link href="/" className="brand-logo">
                  <img src="/images/header-logo.png" alt="header-logo" />
                </Link>
                <a href="#" className="header-location">
                  <div className="location-icon">
                    <i className="bi bi-geo-alt-fill"></i>
                  </div>
                  <div className="location-content">
                    <span>Deliver To</span>
                    <h6>Mohali 160055</h6>
                  </div>
                </a>
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="search-box">
                <i className="bi bi-search"></i>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search products, groceries, electronics and more..."
                />
              </div>
            </div>

            <div className="col-lg-2 col-md-2">
              <div className="d-flex justify-content-md-end justify-content-center gap-2 header-righticons">
                {isLoggedIn ? (
                  <div className="dropdown header-user-dropdown">
                    <button
                      type="button"
                      className="header-icon header-icon-active dropdown-toggle"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                      aria-label="Account menu"
                    >
                      <i className="bi bi-person"></i>
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end header-user-menu">
                      <li>
                        <Link className="dropdown-item" href="/dashboard">
                          <i className="bi bi-grid me-2"></i>
                          Dashboard
                        </Link>
                      </li>
                      <li>
                        <button
                          type="button"
                          className="dropdown-item"
                          onClick={handleLogout}
                        >
                          <i className="bi bi-box-arrow-right me-2"></i>
                          Logout
                        </button>
                      </li>
                    </ul>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="header-icon"
                    onClick={openLoginModal}
                    aria-label="Sign in"
                  >
                    <i className="bi bi-person"></i>
                  </button>
                )}
                <button
                  type="button"
                  className={`header-icon open-cart-btn ${
                    hasCartItems ? "open-cart-btn-active" : ""
                  }`}
                  onClick={onCartClick}
                  disabled={cartLoading || !hasCartItems}
                  aria-label="Open cart"
                >
                  <i className="bi bi-cart3"></i>
                  {!cartLoading && totalItems > 0 && (
                    <span className="cart-badge">{totalItems}</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <CategoryNav onLoadComplete={onCategoryNavLoaded} />
    </>
  );
}
