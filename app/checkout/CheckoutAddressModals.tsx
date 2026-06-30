"use client";

import { useState } from "react";

export default function CheckoutAddressModals() {
  const [addressType, setAddressType] = useState("Home");

  return (
    <>
      <div className="modal fade" id="addressModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content address-modal">
            <div className="modal-header">
              <h5 className="modal-title">Select Delivery Address</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="address-list">
                <label className="address-item">
                  <input type="radio" name="saved-address" defaultChecked />
                  <div>
                    <strong>Home</strong>
                    <p>House No. 125, Sector 78, Mohali</p>
                  </div>
                </label>
                <label className="address-item">
                  <input type="radio" name="saved-address" />
                  <div>
                    <strong>Office</strong>
                    <p>IT Park, Chandigarh</p>
                  </div>
                </label>
              </div>
              <button
                type="button"
                className="custom-btn w-100 mt-3"
                data-bs-target="#addAddressModal"
                data-bs-toggle="modal"
              >
                + Add New Address
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="addAddressModal" tabIndex={-1}>
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content address-modal">
            <div className="modal-header">
              <h5 className="modal-title">Add New Address</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Full Name"
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Mobile Number"
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="House / Flat No"
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Street / Area"
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Landmark"
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Pincode"
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="City"
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="State"
                  />
                </div>
              </div>

              <div className="address-type-wrap mt-4">
                <h6>Address Type</h6>
                <div className="d-flex gap-2 flex-wrap">
                  {["Home", "Office", "Other"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={`address-type-btn ${
                        addressType === type ? "active" : ""
                      }`}
                      onClick={() => setAddressType(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <button type="button" className="custom-btn w-100 mt-4">
                Save Address
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
