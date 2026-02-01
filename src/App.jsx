import AppRoutes from "./routes/AppRoutes";
import { WishlistProvider } from "./context/WishlistContext";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <WishlistProvider>
       <CartProvider>
      <AppRoutes />
      </CartProvider>
    </WishlistProvider>
  );
}

export default App;
