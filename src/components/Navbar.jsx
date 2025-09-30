import { FaUser, FaArrowRight, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { useCart } from '../pages/CartContext';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { cart, cartCount, removeFromCart } = useCart();
  const [showDropdown, setShowDropdown] = useState(false);
  const [userName, setUserName] = useState(localStorage.getItem('userName') || 'User');
  const location = useLocation();

  const sampleProducts = [
    {
      id: 1,
      name: "Wireless Headphones",
      description: "High-quality wireless headphones with noise cancellation",
      price: 299.99,
      image: "/images/headphones.jpg",
    },
    {
      id: 2,
      name: "Smart Watch",
      description: "Advanced fitness tracking smartwatch",
      price: 199.99,
      image: "/images/smartwatch.jpg",
    },
    {
      id: 3,
      name: "Laptop Backpack",
      description: "Durable laptop backpack with multiple compartments",
      price: 79.99,
      image: "/images/backpack.jpg",
    },
    {
      id: 4,
      name: "Gaming Mouse",
      description: "High-precision gaming mouse with RGB lighting",
      price: 89.99,
      image: "/images/mouse.jpg",
    },
  ];

  const cartItems = Object.entries(cart).map(([id, quantity]) => {
    const product = sampleProducts.find(p => p.id === parseInt(id));
    if (!product) return null;
    const subtotal = quantity * product.price;
    return { ...product, quantity, subtotal };
  }).filter(Boolean);

  const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

  const toggleDropdown = () => setShowDropdown(!showDropdown);

  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <>
      <header className="bg-[#003161] shadow-lg px-6 py-3 flex justify-between items-center border-b-2 border-[#002244] relative">
        <div className="flex items-center gap-4">
          <img src="/images/logo.jpg" alt="ECommerce Store" className="h-8 w-auto" />
        </div>
        <nav className="flex items-center gap-6">
          <a href="/home" className="font-medium text-white hover:text-gray-200">
            Home
          </a>
          <a href="/products" className="font-medium text-white hover:text-gray-200">
            Products
          </a>
          <a href="/orders" className="font-medium text-white hover:text-gray-200">
            Order History
          </a>
          <a href="/emi-dashboard" className="font-medium text-white hover:text-gray-200">
            EMI Dashboard
          </a>
          <button 
            onClick={toggleDropdown}
            className="relative font-medium text-white hover:text-gray-200 flex items-center"
          >
            <FaShoppingCart className="text-lg" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </nav>
        <div className="flex items-center gap-4">
          <span className="font-medium text-white flex items-center"><FaUser className="inline mr-1" /> {userName}</span>
          <button onClick={handleLogout} className="px-3 py-1 bg-white text-[#003161] rounded-lg hover:bg-[#002244] hover:text-white hover:shadow-md transition flex items-center">
            Logout <FaArrowRight className="inline ml-1" />
          </button>
        </div>

        {/* Cart Dropdown */}
        {showDropdown && (
          <div className="absolute top-full right-0 mt-2 w-96 bg-white rounded-xl shadow-lg z-50 py-4 max-h-96 overflow-y-auto">
            <h3 className="px-4 py-2 font-bold text-gray-900 border-b">Your Cart ({cartItems.length} items)</h3>
            {cartItems.length === 0 ? (
              <p className="px-4 py-2 text-gray-500">Your cart is empty.</p>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div key={item.id} className="px-4 py-3 flex items-center gap-3 border-b last:border-b-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{item.name}</h4>
                      <p className="text-xs text-gray-500 truncate">{item.description}</p>
                      <p className="text-xs font-bold">${item.price.toFixed(2)} x {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">${item.subtotal.toFixed(2)}</p>
                      <button
                        onClick={() => {
                          removeFromCart(item.id);
                          if (Object.keys(cart).length === 1) setShowDropdown(false);
                        }}
                        className="mt-1 text-xs text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
                <div className="px-4 py-3 border-t">
                  <p className="flex justify-between font-bold text-sm">
                    Total: ${total.toFixed(2)}
                  </p>
                  <div className="flex gap-2 mt-3">
                    <a href="/cart" className="flex-1 bg-[#003161] text-white text-center py-2 rounded hover:bg-[#002244] transition">View Cart</a>
                    <a href="/payment" className="flex-1 bg-gray-600 text-white text-center py-2 rounded hover:bg-gray-700 transition">Checkout</a>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </header>
      {location.pathname !== '/home' && (
        <div className="px-8 py-3">
          <button
            onClick={() => navigate(-1)}
            className="px-3 py-1 bg-white text-[#003161] rounded-lg hover:bg-[#002244] hover:text-white hover:shadow-md transition flex items-center gap-1"
          >
            <FaArrowLeft className="text-sm" /> Back
          </button>
        </div>
      )}
    </>
  );
}
