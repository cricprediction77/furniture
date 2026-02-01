import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { useState } from "react";
import AddressModal from "../pages/dashboard/AddressModal";
import "./CategoryProducts.css";

export default function Cart() {
  const { cartItems, removeFromCart } = useCart();

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setShowAddressModal(true);
  };

  return (
    <div className="category-page">
      <h1 className="category-title">YOUR CART 🛒</h1>

      {cartItems.length === 0 ? (
        <p style={{ textAlign: "center" }}>Your cart is empty.</p>
      ) : (
        <div className="product-grid">
          {cartItems.map((item) => (
            <div key={item.id} className="product-card">
              <div
                className="action-icon cancel-icon"
                onClick={() => removeFromCart(item.id)}
                title="Remove from cart"
              >
                ❌
              </div>

              <img src={item.img || item.mainImg} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="desc">{item.desc}</p>
              <p className="price">₹{item.price.toLocaleString()}</p>

              <div className="card-actions">
                <Link
                  to={`/product/${item.id}`}
                  state={{ product: item }}
                  className="btn-secondary"
                >
                  View Product
                </Link>

                <button
                  className="btn-primary"
                  onClick={() => handleBuyNow(item)}
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Address Modal */}
      <AddressModal
        isOpen={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        product={selectedProduct}
      />
    </div>
  );
}
