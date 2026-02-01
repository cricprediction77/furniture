import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserLayout from "../layouts/UserLayout";
import Home from "../pages/Home";
import Products from "../pages/ProductDetails";
import CategoryProducts from "../pages/CategoryProducts";
import ProductDetails from "../pages/ProductDetails";
import CheckoutPage from "../pages/dashboard/CheckoutPage";

import Dashboard from "../pages/dashboard/Dashboard";
import Orders from "../pages/dashboard/Orders";
import Profile from "../pages/dashboard/Profile";
import Wishlist from "../pages/dashboard/Wishlist";
import Cart from "../pages/Cart";   // ✅ ONLY ONCE

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<CheckoutPage />} />

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="dashboard/orders" element={<Orders />} />
          <Route path="dashboard/profile" element={<Profile />} />
          <Route path="dashboard/wishlist" element={<Wishlist />} />

          <Route path="category/:category" element={<CategoryProducts />} />
          <Route path="product/:id" element={<ProductDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
