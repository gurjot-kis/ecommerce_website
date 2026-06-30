"use client";

import Link from "next/link";
import FooterCategories from "./FooterCategories";

function preventNav(event: React.MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
}

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <Link href="/" className="footer-logo">
              <img src="/images/footer-logo.png" alt="footer-logo" />
            </Link>
            <p className="mb-4">
              Your trusted marketplace for groceries, electronics, fashion and
              everyday essentials.
            </p>
            <div className="social-links d-flex gap-3 mb-4">
              <a
                href="#"
                className="text-white fs-5"
                onClick={preventNav}
                aria-label="Facebook"
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a
                href="#"
                className="text-white fs-5"
                onClick={preventNav}
                aria-label="Twitter"
              >
                <i className="bi bi-twitter-x"></i>
              </a>
              <a
                href="#"
                className="text-white fs-5"
                onClick={preventNav}
                aria-label="Instagram"
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href="#"
                className="text-white fs-5"
                onClick={preventNav}
                aria-label="YouTube"
              >
                <i className="bi bi-youtube"></i>
              </a>
            </div>
            <div className="download-app d-flex flex-wrap gap-2 mt-2">
              <span className="text-white">Download App</span>
              <a href="#" onClick={preventNav}>
                <img src="/images/appstore.png" alt="App Store" className="img-fluid" />
              </a>
              <a href="#" onClick={preventNav}>
                <img
                  src="/images/googleplay.png"
                  alt="Google Play"
                  className="img-fluid"
                />
              </a>
            </div>
          </div>

          <FooterCategories />

         

          <div className="col-lg-2 col-md-4">
            <h5 className="footer-title">Company</h5>
            <div className="footer-links">
              <a href="#" onClick={preventNav}>
                About Us
              </a>
              <a href="#" onClick={preventNav}>
                Careers
              </a>
              <a href="#" onClick={preventNav}>
                Terms
              </a>
              <a href="#" onClick={preventNav}>
                Privacy Policy
              </a>
            </div>
          </div>

          <div className="col-lg-3">
            <h5 className="footer-title">Help</h5>
            <div className="footer-links">
              <a href="#" onClick={preventNav}>
                Payment
              </a>
              <a href="#" onClick={preventNav}>
                Shipping
              </a>
              <a href="#" onClick={preventNav}>
                Returns
              </a>
              <a href="#" onClick={preventNav}>
                Help
              </a>
            </div>
          </div>

        </div>

        <div className="footer-bottom d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div>&copy; 2026 Kisworks. All rights reserved.</div>
          <div>
            <img src="/images/payment.png" alt="payment" />
          </div>
        </div>
      </div>
    </footer>
  );
}
