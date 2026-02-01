import React from "react";
import "./PaymentSummary.css";

const PaymentSummary = ({ product, onBack, onProceed }) => {
  // Calculations based on the UX image
  const productPrice = product.price; 
  const deliveryCharges = 0; // Set to 0 for "FREE" as per image
  const gstAmount = Math.round(productPrice * 0.18);
  const totalAmount = productPrice + deliveryCharges + gstAmount;

  return (
    <div className="payment-overlay">
      <div className="summary-modal">
        <h2 className="summary-title">ORDER SUMMARY</h2>

        {/* Product Snapshot */}
        <div className="order-item-card">
          <img src={product.img} alt={product.name} className="item-img" />
          <div className="item-info">
            <h3>{product.name.toUpperCase()}</h3>
            <p className="item-qty">Qty: 1</p>
          </div>
          <p className="item-main-price">₹{productPrice.toLocaleString()}</p>
        </div>

        <div className="divider-line"></div>

        {/* Financial Breakdown */}
        <div className="price-details">
          <div className="price-row">
            <span>Product Price:</span>
            <span>₹{productPrice.toLocaleString()}</span>
          </div>
          <div className="price-row">
            <span>Delivery Charges:</span>
            <span className="free-tag">FREE</span>
          </div>
          <div className="price-row">
            <span>GST (18%):</span>
            <span>₹{gstAmount.toLocaleString()}</span>
          </div>
        </div>

        {/* Total & Trust Section */}
        <div className="total-section">
          <div className="total-row">
            <span className="total-label">Total Amount:</span>
            <span className="total-value">₹{totalAmount.toLocaleString()}</span>
          </div>
          
          <div className="trust-badges">
             <span>🛡️ Secure Payment</span>
             <span>🔒 Verified SSL</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="summary-footer">
          <button className="btn-back-outline" onClick={onBack}>
            BACK
          </button>
          <button className="btn-proceed-pay" onClick={() => onProceed(totalAmount)}>
            PROCEED TO PAY ₹{totalAmount.toLocaleString()}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;