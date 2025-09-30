import Navbar from '../components/Navbar';
import { useCart } from './CartContext';
import { useState } from 'react';

export default function Payment() {
  const { cart } = useCart();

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

  const cartItems = Object.entries(cart).map(([id, quantity]) => {
    const product = sampleProducts.find(p => p.id === parseInt(id));
    if (!product) return null;
    const subtotal = quantity * product.price;
    return { ...product, quantity, subtotal };
  }).filter(Boolean);

  const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [transactionId] = useState(`TXN-${Date.now()}`); // Placeholder transaction ID

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Payment Details:', { cardNumber, expiry, cvv, transactionId, total });
    alert(`Card payment successful! Transaction ID: ${transactionId}`);
    // Clear cart or redirect after payment
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] py-8">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Details</h2>
          <p className="text-sm text-gray-500 mb-6">Complete your payment</p>

          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <p className="font-bold text-[#003161]">Total Amount: ${total.toFixed(2)}</p>
            <p className="text-sm text-gray-600">Transaction ID: {transactionId}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Card Number
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#003161] focus:outline-none"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Date
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#003161] focus:outline-none"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  placeholder="MM/YY"
                  maxLength={5}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  CVV
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#003161] focus:outline-none"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  placeholder="123"
                  maxLength={3}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#003161] text-white py-3 rounded-lg hover:bg-[#002244] transition shadow-md hover:shadow-lg"
            >
              Confirm Payment
            </button>
          </form>

          <p className="text-sm text-center text-gray-500 mt-4">
            Secure payment powered by our gateway.
          </p>
        </div>
      </div>
    </div>
  );
}
