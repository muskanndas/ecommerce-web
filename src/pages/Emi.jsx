import Navbar from '../components/Navbar';
import { useCart } from './CartContext';
import { useState } from 'react';

export default function Emi() {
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

  const [tenure, setTenure] = useState(3); // Default 3 months
  const monthlyPayment = total / tenure; // 0% interest assumption

  const handleConfirm = () => {
    console.log('EMI Details:', { total, tenure, monthlyPayment });
    alert(`EMI confirmed! Monthly payment: $${monthlyPayment.toFixed(2)} for ${tenure} months. Total: $${total.toFixed(2)}`);
    // Proceed to payment or order confirmation
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] py-8">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">EMI Options</h2>
          <p className="text-sm text-gray-500 mb-6">Choose your installment plan (0% interest)</p>

          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <p className="font-bold text-[#003161]">Total Amount: ${total.toFixed(2)}</p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Tenure
              </label>
              <select
                value={tenure}
                onChange={(e) => setTenure(parseInt(e.target.value))}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#003161] focus:outline-none"
              >
                <option value={3}>3 Months</option>
                <option value={6}>6 Months</option>
                <option value={12}>12 Months</option>
              </select>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="font-bold text-[#003161]">Monthly Payment: ${monthlyPayment.toFixed(2)}</p>
              <p className="text-sm text-gray-600">Total Payable: ${total.toFixed(2)} (0% interest)</p>
            </div>

            <div className="text-xs text-gray-500 space-y-1">
              <p><strong>Terms:</strong></p>
              <ul className="list-disc list-inside space-y-1">
                <li>No processing fee for EMI.</li>
                <li>Payments due on the 1st of each month.</li>
                <li>Early repayment allowed without penalty.</li>
                <li>Subject to credit approval.</li>
              </ul>
            </div>

            <button
              onClick={handleConfirm}
              className="w-full bg-[#003161] text-white py-3 rounded-lg hover:bg-[#002244] transition shadow-md hover:shadow-lg"
            >
              Confirm EMI Plan
            </button>
          </div>

          <p className="text-sm text-center text-gray-500 mt-4">
            Back to <a href="/cart" className="text-indigo-600 hover:underline">Cart</a>
          </p>
        </div>
      </div>
    </div>
  );
}
