import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./pages/CartContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import Emi from "./pages/Emi";
import OrderHistory from "./pages/OrderHistory";
import EmiDashboard from "./pages/EmiDashboard";

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/emi" element={<Emi />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/emi-dashboard" element={<EmiDashboard />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
