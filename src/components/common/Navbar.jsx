import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaUser } from "react-icons/fa";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const { likedItems } = useWishlist(); 
  const { cartItems } = useCart();
// 👈 get wishlist items

  return (
    <nav className="navbar">
      <div className="logo">HomeStyle</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/category/sofas">Sofas</Link></li>
  <li><Link to="/category/chairs">Chairs</Link></li>
  <li><Link to="/category/beds">Beds</Link></li>
      </ul>

      <div className="nav-icons">
        {/* ❤️ Wishlist Icon */}
        <Link to="/wishlist" className="wishlist-link">
          <FaHeart />
          {likedItems.length > 0 && (
            <span className="wishlist-count">{likedItems.length}</span>
          )}
        </Link>
<Link to="/cart" className="wishlist-link">
  <FaShoppingCart />
  {cartItems.length > 0 && (
    <span className="wishlist-count">{cartItems.length}</span>
  )}
</Link>

        <FaUser />
      </div>
    </nav>
  );
}
