import Navbar from '../components/Navbar';
import { useCart } from './CartContext';
import { Link } from 'react-router-dom';

const sampleProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    price: 299.99,
    stock: 50,
    category: "Electronics",
    image: "/images/headphones.jpg",
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Advanced fitness tracking smartwatch",
    price: 199.99,
    stock: 30,
    category: "Electronics",
    image: "/images/smartwatch.jpg",
  },
  {
    id: 3,
    name: "Laptop Backpack",
    description: "Durable laptop backpack with multiple compartments",
    price: 79.99,
    stock: 100,
    category: "Accessories",
    image: "/images/backpack.jpg",
  },
  {
    id: 4,
    name: "Gaming Mouse",
    description: "High-precision gaming mouse with RGB lighting",
    price: 89.99,
    stock: 75,
    category: "Electronics",
    image: "/images/mouse.jpg",
  },
];

export default function Cart() {
  const { cart, addToCart, removeFromCart } = useCart();

  const cartItems = Object.entries(cart).map(([id, quantity]) => {
    const product = sampleProducts.find(p => p.id === parseInt(id));
    if (!product) return null;
    const subtotal = quantity * product.price;
    return { ...product, quantity, subtotal };
  }).filter(Boolean);

  const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="px-10 py-8">
          <h2 className="text-2xl font-bold mb-1">Your Cart</h2>
          <p className="text-gray-500 mb-6">Your cart is empty. <Link to="/products" className="text-indigo-600 hover:underline">Continue shopping</Link></p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="px-10 py-8">
        <h2 className="text-2xl font-bold mb-1">Your Cart</h2>
        <p className="text-gray-500 mb-6">Review your items</p>

        {/* Cart Items Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow p-6 mb-4 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                  <p className="font-bold text-[#003161]">${item.price.toFixed(2)}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="px-2 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
                    >
                      -
                    </button>
                    <span className="px-3 font-medium min-w-[2rem] text-center">{item.quantity}</span>
                    <button
                      onClick={() => addToCart(item.id)}
                      className="px-2 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
                <div className="text-right">
                  <p className="font-bold">${item.subtotal.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Section */}
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <div className="space-y-2 mb-6">
              <p className="flex justify-between">Items: {cartItems.length}</p>
              <p className="flex justify-between">Total: ${total.toFixed(2)}</p>
            </div>
            <div className="space-y-3">
              <Link
                to="/payment"
                className="block w-full bg-[#003161] text-white py-3 rounded-lg text-center hover:bg-[#002244] transition shadow-md hover:shadow-lg"
              >
                Pay Now
              </Link>
              <Link
                to="/emi"
                className="block w-full bg-gray-600 text-white py-3 rounded-lg text-center hover:bg-gray-700 transition shadow-md hover:shadow-lg"
              >
                Pay with EMI
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
