"use client";

import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import AuthModals from "../components/AuthModals";
import { CartContext } from "../components/CartProvider";
import Footer from "../components/Footer";
import Header from "../components/Header";
import MiniCart from "../components/MiniCart";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function getProductImageUrl(imagePath: string) {
  if (!imagePath) return "/images/placeholder.png";
  if (imagePath.startsWith("http")) return imagePath;
  if (imagePath.startsWith("/uploads")) {
    return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}${imagePath}`;
  }
  return imagePath;
}

function CartContent() {
  const cartContext = useContext(CartContext);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("cart-open", isCartOpen);
    return () => {
      document.body.classList.remove("cart-open");
    };
  }, [isCartOpen]);

  useEffect(() => {
    const onEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCartOpen(false);
      }
    };

    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  if (!cartContext) {
    return <div>Loading...</div>;
  }

  const {
    cart,
    cartLoading,
    updatingProductId,
    updateProductQuantity,
    refreshCart,
  } = cartContext;

  const handleRemoveItem = async (productId: string) => {
    try {
      const response = await fetch(`/api/public/cart/${productId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          guest_id: cart.guest_id || "",
        }),
      });

      if (response.ok) {
        await refreshCart();
      }
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  const totalAmount = cart.summary.grandTotal;

  if (cartLoading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "400px" }}
      >
        <div>Loading cart...</div>
      </div>
    );
  }

  const isEmpty = cart.items.length === 0;
  const itemLabel =
    cart.totalItems === 1 ? "1 item" : `${cart.totalItems} items`;

  return (
    <>
      <Header
        onCartClick={() => setIsCartOpen(true)}
        onCategoryNavLoaded={() => {}}
      />

      <section className="main-cart-page">
        <div className="container">
          {isEmpty ? (
            <div className="empty-cart-state">
              <div className="empty-cart-content">
                <div className="empty-cart-icon">
                  <i className="bi bi-bag"></i>
                </div>
                <h3>Your Cart is Empty</h3>
                <p>Looks like you haven&apos;t added anything to your cart yet.</p>
                <Link href="/" className="custom-btn">
                  Continue Shopping
                </Link>
              </div>
            </div>
          ) : (
            <div className="main-cart-layout">
              <div className="main-cart-left">
                <div className="mc-address-card">
                  <div className="mc-address-left">
                    <div className="mc-address-icon">
                      <i className="bi bi-geo-alt-fill"></i>
                    </div>
                    <div>
                      <span>Deliver To</span>
                      <h5>Home • Mohali 160055</h5>
                    </div>
                  </div>
                  <button type="button" className="mc-change-btn">
                    Change
                  </button>
                </div>

                {cart.items.map((item) => {
                  const atMaxStock =
                    item.product != null &&
                    item.quantity >= item.product.stock;

                  return (
                  <div key={item.product_id} className="mc-product-card">
                    <div className="mc-product-image">
                      <img
                        src={getProductImageUrl(item.product?.mainImage || "")}
                        alt={item.product?.name || "Product"}
                      />
                    </div>
                    <div className="mc-product-content">
                      <div className="mc-product-top">
                        <div>
                          <h4>{item.product?.name || "Product"}</h4>
                          <span className="mc-brand">
                            {item.product?.name?.split(" ")[0] || "Brand"}
                          </span>
                          <div className="mc-meta">
                            <span>
                              <i className="bi bi-star-fill"></i>
                              4.7 Rating
                            </span>
                            <span>
                              <i className="bi bi-check-circle-fill"></i>
                              {item.product?.stockStatus === "in_stock"
                                ? "In Stock"
                                : "Out of Stock"}
                            </span>
                          </div>
                        </div>

                        <div className="sidebar-qty-box mc-qty-box">
                          <button
                            type="button"
                            className="minus-btn"
                            disabled={updatingProductId === item.product_id}
                            onClick={() =>
                              updateProductQuantity(
                                item.product_id,
                                item.quantity,
                                -1
                              )
                            }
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
                            disabled={
                              updatingProductId === item.product_id ||
                              atMaxStock
                            }
                            onClick={() =>
                              updateProductQuantity(
                                item.product_id,
                                item.quantity,
                                1
                              )
                            }
                          >
                            <i className="bi bi-plus"></i>
                          </button>
                        </div>
                      </div>

                      <div className="mc-price-row">
                        <span className="mc-old-price">
                          {formatCurrency(item.product?.price || 0)}
                        </span>
                        <h3>
                          {formatCurrency(item.product?.sellingPrice || 0)}
                        </h3>
                        {item.product && item.product.price > 0 && (
                          <span className="mc-off">
                            {Math.round(
                              100 -
                                (item.product.sellingPrice / item.product.price) *
                                  100
                            )}
                            % OFF
                          </span>
                        )}
                      </div>

                      <div className="mc-action-group">
                        <button
                          type="button"
                          className="custom-outline-btn"
                          onClick={() => handleRemoveItem(item.product_id)}
                          disabled={updatingProductId === item.product_id}
                        >
                          <i className="bi bi-trash"></i>
                          Remove
                        </button>
                        <button type="button" className="custom-outline-btn">
                          <i className="bi bi-bookmark"></i>
                          Save For Later
                        </button>
                        <button type="button" className="custom-btn">
                          Buy This Now
                        </button>
                      </div>
                    </div>
                  </div>
                  );
                })}

              </div>

              <div className="main-cart-right">
                <div className="mc-summary-card">
                  <h4>Price Details</h4>

                  <div className="mc-summary-item">
                    <span>Price ({itemLabel})</span>
                    <strong>{formatCurrency(cart.summary.items_total)}</strong>
                  </div>

                  <div className="mc-summary-item">
                    <span>Discount</span>
                    <strong className="mc-green">
                      - {formatCurrency(cart.summary.discount)}
                    </strong>
                  </div>

                  <div className="mc-summary-item">
                    <span>Delivery Charges</span>
                    <strong className="mc-green">
                      {cart.summary.delivery_waived ||
                      cart.summary.delivery_charge === 0
                        ? "FREE"
                        : formatCurrency(cart.summary.delivery_charge || 0)}
                    </strong>
                  </div>

                  <div className="mc-summary-total">
                    <span>Total Amount</span>
                    <h4>{formatCurrency(totalAmount)}</h4>
                  </div>

                  <Link href="/checkout" className="custom-btn w-100">
                    Proceed To Checkout
                  </Link>
                </div>

                <div className="mc-trust-card">
                  <div className="mc-trust-item">
                    <i className="bi bi-shield-check"></i>
                    <span>Safe & Secure Payments</span>
                  </div>
                  <div className="mc-trust-item">
                    <i className="bi bi-arrow-repeat"></i>
                    <span>Easy Returns Available</span>
                  </div>
                  <div className="mc-trust-item">
                    <i className="bi bi-patch-check-fill"></i>
                    <span>100% Genuine Products</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <MiniCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <AuthModals />
    </>
  );
}

export default function CartPage() {
  return <CartContent />;
}
