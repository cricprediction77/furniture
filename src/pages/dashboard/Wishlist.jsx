import { useWishlist } from "../../context/WishlistContext";
import { Link } from "react-router-dom";
import "../CategoryProducts.css";

export default function Wishlist() {
  const { likedItems, toggleLike } = useWishlist();

  return (
    <div className="category-page">
      <h1 className="category-title">YOUR WISHLIST ❤️</h1>

      {likedItems.length === 0 ? (
        <p style={{ textAlign: "center" }}>No liked items yet.</p>
      ) : (
        <div className="product-grid">
          {likedItems.map((item) => (
            <div key={item.id} className="product-card">
              <div
                className="wishlist-icon active"
                onClick={() => toggleLike(item)}
              >
                ♥
              </div>

              <img src={item.img} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="desc">{item.desc}</p>
              <p className="price">₹{item.price.toLocaleString()}</p>

              <Link
                to={`/product/${item.id}`}
                state={{ product: item }}
                className="btn-primary"
              >
                Book
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
