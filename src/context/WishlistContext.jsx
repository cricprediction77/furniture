import React, { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [likedItems, setLikedItems] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(likedItems));
  }, [likedItems]);

 const toggleLike = (item) => {
  setLikedItems((prev) =>
    prev.some((p) => p.id === item.id)
      ? prev.filter((p) => p.id !== item.id)
      : [...prev, item]
  );
};

  return (
    <WishlistContext.Provider value={{ likedItems, toggleLike }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
