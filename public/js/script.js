document.addEventListener("DOMContentLoaded", function () {

  // =========================
  // OPEN CART
  // =========================

  const openCartBtn = document.querySelector(".open-cart-btn");
  const closeCartBtn = document.querySelector(".close-cart-btn");
  const cartSidebar = document.querySelector(".mini-cart-sidebar");
  const cartOverlay = document.querySelector(".cart-overlay");

  if (openCartBtn && cartSidebar && cartOverlay) {

    openCartBtn.addEventListener("click", function () {

      cartSidebar.classList.add("active");
      cartOverlay.classList.add("active");

      document.body.classList.add("cart-open");

    });

  }

  function closeCart() {

    if (cartSidebar) {
      cartSidebar.classList.remove("active");
    }

    if (cartOverlay) {
      cartOverlay.classList.remove("active");
    }

    document.body.classList.remove("cart-open");

  }

  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", closeCart);
  }

  if (cartOverlay) {
    cartOverlay.addEventListener("click", closeCart);
  }


  // =========================
  // ZOOM IMAGE
  // =========================

  const imageWrapper = document.querySelector(".zoom-image-wrapper");

  const mainImage = document.getElementById("mainProductImage");

  const zoomPreview = document.querySelector(".zoom-preview");

  if (imageWrapper && mainImage && zoomPreview) {

    imageWrapper.addEventListener("mousemove", function (e) {

      const rect = imageWrapper.getBoundingClientRect();

      const x = e.clientX - rect.left;

      const y = e.clientY - rect.top;

      const xPercent = (x / rect.width) * 100;

      const yPercent = (y / rect.height) * 100;

      zoomPreview.style.backgroundImage =
        `url(${mainImage.src})`;

      zoomPreview.style.backgroundPosition =
        `${xPercent}% ${yPercent}%`;

    });

    imageWrapper.addEventListener("mouseenter", function () {

      zoomPreview.style.opacity = "1";

      zoomPreview.style.visibility = "visible";

    });

    imageWrapper.addEventListener("mouseleave", function () {

      zoomPreview.style.opacity = "0";

      zoomPreview.style.visibility = "hidden";

    });

  }


  // =========================
  // THUMB SLIDER
  // =========================

  const thumbTrack = document.getElementById("thumbTrack");

  const nextBtn = document.querySelector(".thumb-next");

  const prevBtn = document.querySelector(".thumb-prev");

  if (thumbTrack && nextBtn && prevBtn) {

    nextBtn.addEventListener("click", function () {

      thumbTrack.scrollLeft += 120;

    });

    prevBtn.addEventListener("click", function () {

      thumbTrack.scrollLeft -= 120;

    });

  }


  // =========================
  // PLUS MINUS
  // =========================
document.querySelectorAll(".sidebar-qty-box").forEach(box => {

  const minusBtn = box.querySelector(".minus-btn");

  const plusBtn = box.querySelector(".plus-btn");

  const input = box.querySelector("input");

  if (!minusBtn || !plusBtn || !input) return;

  // PLUS BUTTON

  plusBtn.addEventListener("click", function () {

    let value = parseInt(input.value) || 1;

    input.value = value + 1;

  });

  // MINUS BUTTON

  minusBtn.addEventListener("click", function () {

    let value = parseInt(input.value) || 1;

    // DECREASE QTY

    if (value > 1) {

      input.value = value - 1;

    }

    // REMOVE PRODUCT

    else {

      const cartItem = box.closest(".sidebar-cart-item");

      if (cartItem) {

        // OPTIONAL ANIMATION

        cartItem.style.transition = "0.3s ease";

        cartItem.style.opacity = "0";

        cartItem.style.transform = "translateX(30px)";

        setTimeout(() => {

          cartItem.remove();

        }, 300);

      }

    }

  });

});


  // =========================
  // TOOLTIP
  // =========================

  document.querySelectorAll(".tooltip-icon").forEach(icon => {

    icon.addEventListener("click", function (e) {

      e.stopPropagation();

      const wrapper =
        this.closest(".custom-tooltip-wrapper");

      document.querySelectorAll(".custom-tooltip-wrapper")
        .forEach(item => {

          if (item !== wrapper) {

            item.classList.remove("active");

          }

        });

      wrapper.classList.toggle("active");

    });

  });

  document.addEventListener("click", function () {

    document.querySelectorAll(".custom-tooltip-wrapper")
      .forEach(item => {

        item.classList.remove("active");

      });

  });


  // =========================
  // LOGIN / OTP STEPS
  // =========================

  const sendOtpBtn = document.getElementById("sendOtpBtn");
  const mobileStep = document.getElementById("mobileStep");
  const otpStep = document.getElementById("otpStep");
  const changeNumberBtn = document.querySelector(".change-number-btn");
  const mobileNumber = document.getElementById("mobileNumber");
  const otpMobileText = document.getElementById("otpMobileText");

  if (sendOtpBtn && mobileStep && otpStep) {
    sendOtpBtn.addEventListener("click", function () {
      mobileStep.classList.remove("active");
      otpStep.classList.add("active");

      if (otpMobileText && mobileNumber) {
        const value = mobileNumber.value.trim() || "9876543210";
        otpMobileText.textContent = "+91-" + value;
      }
    });
  }

  if (changeNumberBtn && mobileStep && otpStep) {
    changeNumberBtn.addEventListener("click", function () {
      otpStep.classList.remove("active");
      mobileStep.classList.add("active");
    });
  }

  document.querySelectorAll(".otp-input").forEach((input, index, inputs) => {
    input.addEventListener("input", function () {
      if (this.value.length === 1 && inputs[index + 1]) {
        inputs[index + 1].focus();
      }
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && !this.value && inputs[index - 1]) {
        inputs[index - 1].focus();
      }
    });
  });

});