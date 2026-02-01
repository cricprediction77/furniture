import React from "react";
import { useLocation } from "react-router-dom";
import "./CheckoutPage.css";

const CheckoutPage = () => {
  const { state } = useLocation();
  const { product, address } = state || {};
  const deliveryCharges = 0; // "FREE" as per design
  const gstAmount = Math.round(product.price * 0.18);
  const totalAmount = product.price + deliveryCharges + gstAmount;

  return (
    <div className="checkout-container">
      {/* Left Side: Product Details */}
      <div className="product-section">
        <h1 className="section-header">ORDER DETAILS</h1>
        <div className="product-card-large">
          <img
            src={product.img}
            alt={product.name}
            className="main-product-img"
          />
          <div className="product-text">
            <h2>{product.name}</h2>
            <p className="product-specs">
              Color: Forest Green, Material: Plush Velvet, Dimensions (96")
            </p>
            <div className="qty-selector">
              <span>Qty: 1</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Price Breakdown */}
      <div className="summary-section">
        <div className="summary-card-sticky">
          {/* ✅ DELIVERY ADDRESS ADDED HERE */}
          <div className="delivery-address-box">
            <h3>DELIVERY ADDRESS</h3>
            <p>
              <strong>{address.fullName}</strong> ({address.addressType})
            </p>
            <p>
              {address.houseAddress}, {address.streetArea}
            </p>
            <p>
              {address.city}, {address.state} - {address.pincode}
            </p>
            <p>📞 {address.phone}</p>
          </div>

          <h3>ORDER SUMMARY</h3>

          <div className="price-table">
            <div className="price-item">
              <span>Product Price:</span>
              <span>₹{product.price.toLocaleString()}</span>
            </div>
            <div className="price-item">
              <span>Delivery Charges:</span>
              <span className="free-text">FREE</span>
            </div>
            <div className="price-item">
              <span>GST (18%):</span>
              <span>₹{gstAmount.toLocaleString()}</span>
            </div>
            <hr />
            <div className="price-item total-row">
              <span>TOTAL AMOUNT:</span>
              <span>₹{totalAmount.toLocaleString()}</span>
            </div>
          </div>

          <button className="pay-now-btn">
            PROCEED TO PAY ₹{totalAmount.toLocaleString()}
          </button>

          <div className="trust-footer">
            <span>🛡️ Secure Payment</span>
            <span>🔒 Verified SSL</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
