import Navbar from '../components/Navbar';
import { useCart } from './CartContext';

const sampleProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    price: 299.99,
    stock: 50,
    category: "Electronics",
    image: "/images/headphones.jpg", // Replace with your preferred image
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
  //  {
  //   id: 5,
  //   name: "Mechanical Keyboard",
  //   description: "RGB mechanical keyboard with blue switches",
  //   price: 129.99,
  //   stock: 40,
  //   category: "Electronics",
  //   image: "/images/keyboard.jpg",
  // },
  // {
  //   id: 6,
  //   name: "Bluetooth Speaker",
  //   description: "Portable speaker with deep bass and waterproof design",
  //   price: 149.99,
  //   stock: 60,
  //   category: "Electronics",
  //   image: "/images/speaker.jpg",
  // },
  // {
  //   id: 7,
  //   name: "Office Chair",
  //   description: "Ergonomic office chair with lumbar support",
  //   price: 249.99,
  //   stock: 20,
  //   category: "Furniture",
  //   image: "/images/chair.jpg",
  // },
  // {
  //   id: 8,
  //   name: "Running Shoes",
  //   description: "Lightweight and durable running shoes",
  //   price: 89.99,
  //   stock: 80,
  //   category: "Fashion",
  //   image: "/images/shoes.jpg",
  // },
  // {
  //   id: 9,
  //   name: "Coffee Maker",
  //   description: "Automatic coffee maker with programmable settings",
  //   price: 179.99,
  //   stock: 25,
  //   category: "Appliances",
  //   image: "/images/coffeemaker.jpg",
  // },
  // {
  //   id: 10,
  //   name: "LED Monitor",
  //   description: "27-inch Full HD LED monitor with slim design",
  //   price: 229.99,
  //   stock: 35,
  //   category: "Electronics",
  //   image: "/images/monitor.jpg",
  // },
];

export default function Products() {
  const { cart, addToCart, removeFromCart, cartCount } = useCart();

  const cartTotal = sampleProducts.reduce(
    (sum, p) => sum + (cart[p.id] || 0) * p.price,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="px-10 py-8">
        <h2 className="text-5xl font-bold mb-1 text-center">Our Products</h2>
        <p className="text-gray-500 mb-6 text-center">Discover our amazing collection</p>

        <div className="flex justify-end mb-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-lg font-medium">
            Cart ({cartCount}) ${cartTotal.toFixed(2)}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sampleProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition p-6 flex flex-col h-full"
            >
              <img
                src={product.image}
                alt={product.name}
                className="rounded-lg mb-4 h-56 object-cover"
              />
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-500 text-sm mb-2">{product.description}</p>
              <p className="font-bold">${product.price.toFixed(2)}</p>
              <p className="text-sm text-gray-500">{product.stock} in stock</p>
              <span className="text-xs mt-2 inline-block bg-gray-100 px-2 py-1 rounded-full">
                {product.category}
              </span>

              <div className="mt-auto pt-4">
                {cart[product.id] ? (
                  <div className="flex items-center justify-between">
                    <button
                      className="px-3 py-1 bg-gray-200 rounded-lg"
                      onClick={() => removeFromCart(product.id)}
                    >
                      -
                    </button>
                    <span>{cart[product.id]} in cart</span>
                    <button
                      className="px-3 py-1 bg-gray-200 rounded-lg"
                      onClick={() => addToCart(product.id)}
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    className="w-full mt-2 bg-black text-white py-2 rounded-lg hover:bg-gray-900"
                    onClick={() => addToCart(product.id)}
                  >
                    + Add to Cart
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
