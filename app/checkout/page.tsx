"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "../components/AuthProvider";
import AuthModals from "../components/AuthModals";
import { useCart } from "../components/CartProvider";
import Footer from "../components/Footer";
import Header from "../components/Header";
import MiniCart from "../components/MiniCart";
import { formatCurrency, getProductImageUrl } from "@/lib/products";
import CheckoutAddressModals from "./CheckoutAddressModals";

function getCheckoutImageUrl(imagePath: string) {
  if (!imagePath) return "/images/placeholder.png";
  if (imagePath.startsWith("http")) return imagePath;
  if (imagePath.startsWith("/uploads")) {
    return `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}${imagePath}`;
  }
  return getProductImageUrl(imagePath);
}

export default function CheckoutPage() {
  const { cart, cartLoading } = useCart();
  const { user } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { items, summary, totalItems } = cart;
  const currency = items[0]?.product?.currency || "INR";
  const grandTotal = summary.grandTotal ?? 0;
  const discount = summary.discount ?? 0;
  const handlingCharge = summary.handling_charge ?? 0;
  const deliveryCharge = summary.delivery_charge ?? 0;
  const deliveryWaived = summary.delivery_waived === true;

  useEffect(() => {
    document.body.classList.toggle("cart-open", isCartOpen);
    return () => {
      document.body.classList.remove("cart-open");
    };
  }, [isCartOpen]);

  if (cartLoading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "400px" }}
      >
        <div>Loading checkout...</div>
      </div>
    );
  }

  const isEmpty = items.length === 0;

  return (
    <>
      <Header
        onCartClick={() => setIsCartOpen(true)}
        onCategoryNavLoaded={() => {}}
      />

      <section className="checkout-section section-padding">
        <div className="container">
          <div className="chackout-wrapper d-flex align-items-center justify-content-between">
            <div className="checkout-page-head">
              <h2>Checkout</h2>
              <p>Review your order and complete your purchase</p>
            </div>
            <Link href="/cart" className="checkout-back-btn">
              <i className="bi bi-arrow-left"></i> Back to Cart
            </Link>
          </div>

          {isEmpty ? (
            <div className="empty-cart-state">
              <div className="empty-cart-content">
                <div className="empty-cart-icon">
                  <i className="bi bi-bag"></i>
                </div>
                <h3>Your Cart is Empty</h3>
                <p>Add items to your cart before checkout.</p>
                <Link href="/" className="custom-btn">
                  Continue Shopping
                </Link>
              </div>
            </div>
          ) : (
            <div className="row g-4">
              <div className="col-xl-8">
                <div className="checkout-left-wrap">
                  <div className="checkout-card">
                    <div className="checkout-card-head">
                      <h4>Delivery Address</h4>
                      <button
                        type="button"
                        className="checkout-change-btn"
                        data-bs-toggle="modal"
                        data-bs-target="#addressModal"
                      >
                        Change
                      </button>
                    </div>
                    <div className="checkout-address-box">
                      <span className="checkout-address-tag">
                        <i className="bi bi-geo-alt-fill"></i> Home
                      </span>
                      <h6>{user?.name || "Tamnna Sharma"}</h6>
                      <p>
                        House No. 125,
                        <br />
                        Sector 78,
                        <br />
                        Mohali,
                        <br />
                        Punjab - 140308
                      </p>
                      <span className="checkout-phone">+91 98765 43210</span>
                    </div>
                  </div>

                  <div className="checkout-card">
                    <div className="checkout-card-head">
                      <h4>Delivery Instructions</h4>
                    </div>
                    <div className="checkout-instruction-wrap">
                      <label className="checkout-instruction-item">
                        <input
                          type="radio"
                          defaultChecked
                          name="instruction"
                        />
                        Leave at Door
                      </label>
                      <label className="checkout-instruction-item">
                        <input type="radio" name="instruction" />
                        Ring Bell
                      </label>
                      <label className="checkout-instruction-item">
                        <input type="radio" name="instruction" />
                        Call On Arrival
                      </label>
                      <label className="checkout-instruction-item">
                        <input type="radio" name="instruction" />
                        Hand To Me
                      </label>
                    </div>
                  </div>

                  <div className="checkout-card">
                    <div className="checkout-card-head">
                      <h4>Delivery Slot</h4>
                    </div>
                    <div className="checkout-slot-wrap">
                      <label className="checkout-slot-item">
                        <input type="radio" defaultChecked name="slot" />
                        <div>
                          <strong>Express Delivery</strong>
                          <span>Delivery in 10-15 mins</span>
                        </div>
                      </label>
                      <label className="checkout-slot-item">
                        <input type="radio" name="slot" />
                        <div>
                          <strong>Scheduled Delivery</strong>
                          <span>Today 6 PM - 8 PM</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="checkout-card">
                    <div className="checkout-card-head">
                      <h4>Payment Method</h4>
                    </div>
                    <div className="checkout-payment-list">
                      <label className="checkout-payment-item">
                        <input type="radio" defaultChecked name="payment" />
                        Cash On Delivery
                      </label>
                      <label className="checkout-payment-item">
                        <input type="radio" name="payment" />
                        UPI Payment
                      </label>
                      <label className="checkout-payment-item">
                        <input type="radio" name="payment" />
                        Credit / Debit Card
                      </label>
                      <label className="checkout-payment-item">
                        <input type="radio" name="payment" />
                        Net Banking
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-xl-4">
                <div className="checkout-summary-wrap">
                  <div className="checkout-summary-card">
                    <h4>
                      Your Items ({totalItems})
                    </h4>
                    {items.map((item) => (
                      <div key={item.product_id} className="checkout-order-item">
                        <img
                          src={getCheckoutImageUrl(
                            item.product?.mainImage || ""
                          )}
                          alt={item.product?.name || "Product"}
                        />
                        <div>
                          <h6>{item.product?.name || "Product"}</h6>
                          <span>Qty : {item.quantity}</span>
                        </div>
                        <strong>
                          {formatCurrency(item.itemTotal, currency)}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="checkout-summary-card">
                    <h4>Bill Details</h4>
                    <div className="checkout-bill-row">
                      <span>Item Total</span>
                      <strong>
                        {formatCurrency(summary.items_total, currency)}
                      </strong>
                    </div>
                    <div className="checkout-bill-row">
                      <span>Delivery Fee</span>
                      <strong>
                        {deliveryWaived || deliveryCharge === 0
                          ? "FREE"
                          : formatCurrency(deliveryCharge, currency)}
                      </strong>
                    </div>
                    {handlingCharge > 0 && (
                      <div className="checkout-bill-row">
                        <span>Platform Fee</span>
                        <strong>
                          {formatCurrency(handlingCharge, currency)}
                        </strong>
                      </div>
                    )}
                    {summary.small_cart_charge != null &&
                      summary.small_cart_charge > 0 && (
                        <div className="checkout-bill-row">
                          <span>Small Cart Charge</span>
                          <strong>
                            {formatCurrency(
                              summary.small_cart_charge,
                              currency
                            )}
                          </strong>
                        </div>
                      )}
                    {discount > 0 && (
                      <div className="checkout-bill-row">
                        <span>Discount</span>
                        <strong className="text-success">
                          -{formatCurrency(discount, currency)}
                        </strong>
                      </div>
                    )}
                    <div className="checkout-total-row">
                      <span>To Pay</span>
                      <strong>{formatCurrency(grandTotal, currency)}</strong>
                    </div>
                  </div>

                  {discount > 0 && (
                    <div className="checkout-saving-card">
                      You saved {formatCurrency(discount, currency)} on this
                      order
                    </div>
                  )}

                  <button type="button" className="custom-btn w-100 text-center">
                    Place Order • {formatCurrency(grandTotal, currency)}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <CheckoutAddressModals />
      <Footer />
      <MiniCart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <AuthModals />
    </>
  );
}
