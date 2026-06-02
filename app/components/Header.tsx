import Link from "next/link";
import CategoryNav from "./CategoryNav";

type HeaderProps = {
  onCartClick: () => void;
};

export default function Header({ onCartClick }: HeaderProps) {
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
                <a
                  href="#"
                  className="header-icon"
                  data-bs-toggle="modal"
                  data-bs-target="#loginModal"
                >
                  <i className="bi bi-person"></i>
                </a>
                <button
                  type="button"
                  className="header-icon open-cart-btn"
                  onClick={onCartClick}
                >
                  <i className="bi bi-cart3"></i>
                  <span className="cart-badge">1</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <CategoryNav />
    </>
  );
}
