export default function AuthModals() {
  return (
    <>
      <div className="modal fade login-modal" id="loginModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <button
              type="button"
              className="login-modal-close"
              data-bs-dismiss="modal"
            >
              <i className="bi bi-x-lg"></i>
            </button>
            <div className="modal-body">
              <div className="shop-auth-card">
                <div className="login-step active" id="mobileStep">
                  <div className="shop-auth-logo">
                    <img src="/images/header-logo.png" alt="logo" />
                  </div>
                  <div className="shop-auth-top">
                    <h3>Sign in or create account</h3>
                    <p>Enter mobile number or email</p>
                  </div>
                  <form id="loginStepForm">
                    <div className="shop-auth-input-group">
                      <span className="country-code">+91</span>
                      <input
                        type="text"
                        placeholder="Enter mobile number"
                        id="mobileNumber"
                      />
                    </div>
                    <button type="button" className="custom-btn w-100" id="sendOtpBtn">
                      Continue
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

                <div className="login-step" id="otpStep">
                  <div className="shop-otp-header">
                    <button type="button" className="shop-otp-back change-number-btn">
                      <i className="bi bi-arrow-left"></i>
                    </button>
                    <h5>OTP Verification</h5>
                  </div>
                  <div className="shop-otp-body">
                    <p>We have sent a verification code to</p>
                    <h6 id="otpMobileText">+91-9876543210</h6>
                    <div className="otp-input-wrapper">
                      <input type="text" maxLength={1} className="otp-input" />
                      <input type="text" maxLength={1} className="otp-input" />
                      <input type="text" maxLength={1} className="otp-input" />
                      <input type="text" maxLength={1} className="otp-input" />
                    </div>
                    <a className="otp-resend-text" href="#">
                      <span className="otp-resend-code">Resend Code</span> (in 20 secs)
                    </a>
                  </div>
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
