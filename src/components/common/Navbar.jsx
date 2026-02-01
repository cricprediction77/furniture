import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart } from "react-icons/fa"; // ❌ Removed FaUser
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import logo from "../../assets/logo.jpg";

export default function Navbar() {
  const { likedItems } = useWishlist();
  const { cartItems } = useCart();

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        padding: "12px 20px",
        backgroundColor: "#fff",
        borderBottom: "1px solid #eee",
        position: "relative",
      }}
    >
      <Link to="/" style={{ display: "flex", alignItems: "center" }}>
        <img
          src={logo}
          alt="HomeStyle Logo"
          style={{
            height: "40px",
            width: "auto",
            objectFit: "contain",
          }}
        />
      </Link>

      <ul
        style={{
          listStyle: "none",
          display: "flex",
          gap: "12px",
          margin: 0,
          padding: 0,
          fontSize: "16px",
          fontWeight: "500",
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <li>
          <Link to="/" style={{ textDecoration: "none", color: "#222" }}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/category/sofas" style={{ textDecoration: "none", color: "#222" }}>
            Sofas
          </Link>
        </li>
        <li>
          <Link to="/category/chairs" style={{ textDecoration: "none", color: "#222" }}>
            Chairs
          </Link>
        </li>
      </ul>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          fontSize: "18px",
          flexShrink: 0,
          marginLeft: "auto",
        }}
      >
        <Link to="/wishlist" style={{ position: "relative", color: "inherit" }}>
          <FaHeart />
          {likedItems.length > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-6px",
                right: "-10px",
                background: "#ff4d6d",
                color: "white",
                fontSize: "11px",
                borderRadius: "50%",
                padding: "2px 6px",
              }}
            >
              {likedItems.length}
            </span>
          )}
        </Link>

        <Link to="/cart" style={{ position: "relative", color: "inherit" }}>
          <FaShoppingCart />
          {cartItems.length > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-6px",
                right: "-10px",
                background: "#ff4d6d",
                color: "white",
                fontSize: "11px",
                borderRadius: "50%",
                padding: "2px 6px",
              }}
            >
              {cartItems.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
