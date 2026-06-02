type MiniCartProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MiniCart({ isOpen, onClose }: MiniCartProps) {
  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? "active" : ""}`}
        onClick={onClose}
      ></div>
      <div className={`mini-cart-sidebar ${isOpen ? "active" : ""}`}>
        <div className="mini-cart-header">
          <div className="cart-header-top">
            <div>
              <h4>Your Cart</h4>
              <span>2 Items Added</span>
            </div>
            <div className="cart-header-actions">
              <button type="button" className="share-cart-btn">
                <i className="bi bi-share"></i>
              </button>
              <button
                type="button"
                className="close-cart-btn"
                onClick={onClose}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
          </div>

          <div className="delivery-address-box">
            <div className="delivery-address-icon">
              <i className="bi bi-geo-alt-fill"></i>
            </div>
            <div className="delivery-address-content">
              <span>Delivery in 10 Minutes</span>
              <h6>Home • Mohali 160055</h6>
            </div>
          </div>
        </div>

        <div className="mini-cart-body">
          <div className="sidebar-cart-item">
            <div className="sidebar-cart-image">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop"
                alt=""
              />
            </div>
            <div className="sidebar-cart-content">
              <h5>Nike Air Max Shoes</h5>
              <span className="sidebar-cart-category">Running Shoes</span>
              <div className="sidebar-cart-bottom">
                <div className="sidebar-cart-price">
                  ₹4,999{" "}
                  <span className="mini-cart-dele">
                    <del>₹7,999</del>
                  </span>
                </div>
                <div className="sidebar-qty-box">
                  <button type="button" className="minus-btn">
                    <i className="bi bi-dash"></i>
                  </button>
                  <input type="text" defaultValue="1" readOnly />
                  <button type="button" className="plus-btn">
                    <i className="bi bi-plus"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="sidebar-cart-item">
            <div className="sidebar-cart-image">
              <img
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop"
                alt=""
              />
            </div>
            <div className="sidebar-cart-content">
              <h5>iPhone 15 Pro Max</h5>
              <span className="sidebar-cart-category">Electronics</span>
              <div className="sidebar-cart-bottom">
                <div className="sidebar-cart-price">
                  ₹1,34,90
                  <span className="mini-cart-dele">
                    <del>₹2,999</del>
                  </span>
                </div>
                <div className="sidebar-qty-box">
                  <button type="button" className="minus-btn">
                    <i className="bi bi-dash"></i>
                  </button>
                  <input type="text" defaultValue="1" readOnly />
                  <button type="button" className="plus-btn">
                    <i className="bi bi-plus"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mini-cart-footer-wrapper">
          <div className="bill-details-box">
            <h5>Bill Details</h5>
            <div className="bill-detail-item">
              <span className="bill-label">
                <i className="bi bi-bag-check"></i>
                Items Total
              </span>
              <strong>₹64</strong>
            </div>
            <div className="bill-detail-item">
              <span className="bill-label">
                <i className="bi bi-bicycle"></i>
                Delivery Charge
                <div className="custom-tooltip-wrapper">
                  <button type="button" className="tooltip-icon">
                    <i className="bi bi-info-circle"></i>
                  </button>
                  <div className="custom-tooltip-box">
                    <h6>Delivery Charge</h6>
                    <p>
                      Delivery fee depends on distance, order value and surge
                      conditions.
                    </p>
                  </div>
                </div>
              </span>
              <strong>
                <span className="old-price">₹25</span>
                <span className="free-price">FREE</span>
              </strong>
            </div>
            <div className="bill-detail-item">
              <span className="bill-label">
                <i className="bi bi-box-seam"></i>
                Handling Charge
                <div className="custom-tooltip-wrapper">
                  <button type="button" className="tooltip-icon">
                    <i className="bi bi-info-circle"></i>
                  </button>
                  <div className="custom-tooltip-box">
                    <h6>Handling Charge</h6>
                    <p>
                      This fee helps maintain packaging quality and smoother
                      order handling.
                    </p>
                  </div>
                </div>
              </span>
              <strong>₹2</strong>
            </div>
          </div>

          <div className="sidebar-cart-total">
            <div className="grand-total-row">
              <span className="bill-label">
                Grand Total
                <div className="custom-tooltip-wrapper">
                  <button type="button" className="tooltip-icon">
                    <i className="bi bi-info-circle"></i>
                  </button>
                  <div className="custom-tooltip-box">
                    <h6>Grand Total</h6>
                    <p>
                      Includes item total, delivery fee, handling charges and
                      applicable taxes.
                    </p>
                  </div>
                </div>
              </span>
              <h4>₹91</h4>
            </div>
          </div>

          <div className="cart-policy-note">
            <h6>Cancellation Policy</h6>
            <p>
              Orders cannot be cancelled once packed for delivery. In case of
              unexpected delays, a refund will be provided if applicable.
            </p>
          </div>
        </div>

        <div className="mini-cart-footer">
          <a href="#" className="checkout-strip-btn">
            <div className="checkout-price-box">
              <h5>₹91</h5>
              <span>TOTAL</span>
            </div>
            <div className="checkout-strip-text">
              View Cart
              <span>
                <i className="bi bi-chevron-right"></i>
              </span>
            </div>
          </a>
        </div>
      </div>
    </>
  );
}
