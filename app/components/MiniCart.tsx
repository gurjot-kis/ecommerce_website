"use client";

import { formatCurrency, getProductImageUrl } from "@/lib/products";
import { openLoginModal } from "@/lib/cart";
import { useAuth } from "./AuthProvider";
import { useCart } from "./CartProvider";

type MiniCartProps = {
  isOpen: boolean;
  onClose: () => void;
};

function getItemsLabel(count: number) {
  if (count === 0) return "No Items Added";
  if (count === 1) return "1 Item Added";
  return `${count} Items Added`;
}

export default function MiniCart({ isOpen, onClose }: MiniCartProps) {
  const { cart, totalItems, updatingProductId, updateProductQuantity } =
    useCart();
  const { isLoggedIn } = useAuth();
  const { items, summary } = cart;

  async function handleQuantityChange(
    productId: string,
    currentQuantity: number,
    delta: 1 | -1
  ) {
    await updateProductQuantity(productId, currentQuantity, delta);
  }

  const currency = items[0]?.product?.currency || "INR";
  const grandTotal = summary.grandTotal ?? 0;
  const itemsTotal = summary.items_total ?? 0;
  const handlingCharge = summary.handling_charge ?? 0;
  const deliveryCharge = summary.delivery_charge ?? 0;
  const deliveryWaived = summary.delivery_waived === true;

  function handleFooterClick(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (isLoggedIn) {
      window.location.href = "/cart";
    } else {
      openLoginModal();
    }
  }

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
              <span>{getItemsLabel(totalItems)}</span>
            </div>
            <div className="cart-header-actions">
              {/* <button type="button" className="share-cart-btn">
                <i className="bi bi-share"></i>
              </button> */}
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
          {items.length === 0 ? (
            <p className="text-center text-muted py-4 mb-0">
              Your cart is empty.
            </p>
          ) : (
            items.map((item) => {
              const product = item.product;
              if (!product) return null;

              const isUpdating = updatingProductId === item.product_id;
              const atMaxStock = item.quantity >= product.stock;

              return (
                <div key={item.product_id} className="sidebar-cart-item">
                  <div className="sidebar-cart-image">
                    <img
                      src={getProductImageUrl(product.mainImage)}
                      alt={product.name}
                    />
                  </div>
                  <div className="sidebar-cart-content">
                    <h5>{product.name}</h5>
                    <span className="sidebar-cart-category">
                      {product.stockStatus === "in_stock"
                        ? "In Stock"
                        : product.stockStatus}
                    </span>
                    <div className="sidebar-cart-bottom">
                      <div className="sidebar-cart-price">
                        {formatCurrency(product.sellingPrice, product.currency)}
                        {product.price > product.sellingPrice && (
                          <span className="mini-cart-dele">
                            <del>
                              {formatCurrency(product.price, product.currency)}
                            </del>
                          </span>
                        )}
                      </div>
                      <div className="sidebar-qty-box">
                        <button
                          type="button"
                          className="minus-btn"
                          disabled={isUpdating}
                          onClick={() =>
                            handleQuantityChange(
                              item.product_id,
                              item.quantity,
                              -1
                            )
                          }
                          aria-label="Decrease quantity"
                        >
                          <i className="bi bi-dash"></i>
                        </button>
                        <input
                          type="text"
                          value={item.quantity}
                          readOnly
                          aria-label="Quantity"
                        />
                        <button
                          type="button"
                          className="plus-btn"
                          disabled={isUpdating || atMaxStock}
                          onClick={() =>
                            handleQuantityChange(
                              item.product_id,
                              item.quantity,
                              1
                            )
                          }
                          aria-label="Increase quantity"
                        >
                          <i className="bi bi-plus"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="mini-cart-footer-wrapper">
          <div className="bill-details-box">
            <h5>Bill Details</h5>
            <div className="bill-detail-item">
              <span className="bill-label">
                <i className="bi bi-bag-check"></i>
                Items Total
              </span>
              <strong>{formatCurrency(itemsTotal, currency)}</strong>
            </div>
            {(deliveryWaived || deliveryCharge > 0) && (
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
                  {deliveryWaived ? (
                    <>
                      {deliveryCharge > 0 && (
                        <span className="old-price">
                          {formatCurrency(deliveryCharge, currency)}
                        </span>
                      )}
                      <span className="free-price">FREE</span>
                    </>
                  ) : (
                    formatCurrency(deliveryCharge, currency)
                  )}
                </strong>
              </div>
            )}
            {handlingCharge > 0 && (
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
                <strong>{formatCurrency(handlingCharge, currency)}</strong>
              </div>
            )}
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
              <h4>{formatCurrency(grandTotal, currency)}</h4>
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
          <a href="#" className="checkout-strip-btn" onClick={handleFooterClick}>
            <div className="checkout-price-box">
              <h5>{formatCurrency(grandTotal, currency)}</h5>
              <span>TOTAL</span>
            </div>
            <div className="checkout-strip-text">
              {isLoggedIn ? "View Cart" : "Login to Proceed"}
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
