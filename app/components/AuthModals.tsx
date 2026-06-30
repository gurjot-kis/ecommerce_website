"use client";

import { FormEvent, useState } from "react";
import { useAuth } from "./AuthProvider";
import {
  closeBootstrapModal,
  formatPhoneDisplay,
  normalizePhoneDigits,
  sendLoginOtp,
  verifyLoginOtp,
} from "@/lib/auth";

type LoginStep = "mobile" | "otp";

export default function AuthModals() {
  const { refreshUser } = useAuth();
  const [loginStep, setLoginStep] = useState<LoginStep>("mobile");
  const [phone, setPhone] = useState("");
  const [verifyPhone, setVerifyPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);

  function resetLoginFlow() {
    setLoginStep("mobile");
    setOtp("");
    setError("");
  }

  async function handleSendOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const digits = normalizePhoneDigits(phone);
    if (digits.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSendingOtp(true);

    try {
      const response = await sendLoginOtp(digits);
      const apiPhone = response.data?.phone || `+91${digits}`;

      setVerifyPhone(apiPhone);
      setLoginStep("otp");
      setOtp("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to send OTP";
      setError(message);
    } finally {
      setSendingOtp(false);
    }
  }

  async function handleVerifyOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!otp.trim()) {
      setError("Please enter the OTP.");
      return;
    }

    setVerifyingOtp(true);

    try {
      await verifyLoginOtp(verifyPhone || phone, otp);
      refreshUser();
      closeBootstrapModal("loginModal");
      resetLoginFlow();
      setPhone("");
      setVerifyPhone("");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "OTP verification failed";
      setError(message);
    } finally {
      setVerifyingOtp(false);
    }
  }

  return (
    <>
      <div className="modal fade login-modal" id="loginModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <button
              type="button"
              className="login-modal-close"
              data-bs-dismiss="modal"
              onClick={resetLoginFlow}
            >
              <i className="bi bi-x-lg"></i>
            </button>
            <div className="modal-body">
              <div className="shop-auth-card">
                <div
                  className={`login-step ${loginStep === "mobile" ? "active" : ""}`}
                >
                  <div className="shop-auth-logo">
                    <img src="/images/header-logo.png" alt="logo" />
                  </div>
                  <div className="shop-auth-top">
                    <h3>Sign in or create account</h3>
                    <p>Enter mobile number or email</p>
                  </div>
                  <form onSubmit={handleSendOtp}>
                    <div className="shop-auth-input-group">
                      <span className="country-code">+91</span>
                      <input
                        type="tel"
                        placeholder="Enter mobile number"
                        value={phone}
                        maxLength={10}
                        inputMode="numeric"
                        onChange={(event) => {
                          setPhone(
                            event.target.value.replace(/\D/g, "").slice(0, 10)
                          );
                          setError("");
                        }}
                      />
                    </div>
                    {error && loginStep === "mobile" && (
                      <p className="text-danger small mb-3">{error}</p>
                    )}
                    <button
                      type="submit"
                      className="custom-btn w-100"
                      disabled={sendingOtp}
                    >
                      {sendingOtp ? "Sending OTP..." : "Continue"}
                    </button>
                  </form>
                  <p className="shop-auth-note">
                    By continuing, you agree to our{" "}
                    <a href="#">Conditions of Use</a> and{" "}
                    <a href="#">Privacy Notice</a>
                  </p>
                  <div className="shop-auth-divider">
                    <span>New Customer?</span>
                  </div>
                  <a
                    href="#"
                    className="custom-outline-btn w-100 text-center"
                    data-bs-toggle="modal"
                    data-bs-target="#signupModal"
                  >
                    Create your account
                  </a>
                </div>

                <div
                  className={`login-step ${loginStep === "otp" ? "active" : ""}`}
                >
                  <div className="shop-otp-header">
                    <button
                      type="button"
                      className="shop-otp-back change-number-btn"
                      onClick={() => {
                        setLoginStep("mobile");
                        setOtp("");
                        setError("");
                      }}
                    >
                      <i className="bi bi-arrow-left"></i>
                    </button>
                    <h5>OTP Verification</h5>
                  </div>
                  <form onSubmit={handleVerifyOtp}>
                    <div className="shop-otp-body">
                      <p>We have sent a verification code to</p>
                      <h6>
                        {formatPhoneDisplay(verifyPhone || phone)}
                      </h6>
                      <div className="shop-auth-input mb-4">
                        <input
                          type="text"
                          placeholder="Enter OTP"
                          value={otp}
                          maxLength={6}
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          onChange={(event) => {
                            setOtp(
                              event.target.value.replace(/\D/g, "").slice(0, 6)
                            );
                            setError("");
                          }}
                        />
                      </div>
                      {error && loginStep === "otp" && (
                        <p className="text-danger small mb-3">{error}</p>
                      )}
                      <button
                        type="submit"
                        className="custom-btn w-100"
                        disabled={verifyingOtp}
                      >
                        {verifyingOtp ? "Verifying..." : "Verify & Login"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade signup-modal" id="signupModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <button
              type="button"
              className="signup-modal-close"
              data-bs-dismiss="modal"
            >
              <i className="bi bi-x-lg"></i>
            </button>
            <div className="modal-body">
              <div className="shop-auth-card">
                <div className="shop-auth-logo">
                  <img src="/images/header-logo.png" alt="logo" />
                </div>
                <div className="shop-auth-top">
                  <h3>Create your account</h3>
                  <p>Enter your details to continue</p>
                </div>
                <form>
                  <div className="shop-auth-grid">
                    <div className="shop-auth-input">
                      <input type="text" placeholder="Full Name" />
                    </div>
                    <div className="shop-auth-input">
                      <input type="text" placeholder="Mobile Number" />
                    </div>
                  </div>
                  <div className="shop-auth-input">
                    <input type="email" placeholder="Email Address" />
                  </div>
                  <div className="shop-auth-input">
                    <input type="password" placeholder="Create Password" />
                  </div>
                  <button type="button" className="custom-btn w-100">
                    Create Account
                  </button>
                </form>
                <p className="shop-auth-note">
                  By creating an account, you agree to our{" "}
                  <a href="#">Conditions of Use</a> and{" "}
                  <a href="#">Privacy Notice</a>
                </p>
                <div className="shop-auth-divider">
                  <span>Already have an account?</span>
                </div>
                <button
                  type="button"
                  className="custom-outline-btn w-100"
                  data-bs-dismiss="modal"
                  data-bs-toggle="modal"
                  data-bs-target="#loginModal"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
