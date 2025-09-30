import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useCart } from "./CartContext";
import { getAllProducts } from "../services/productApi";

export default function Products() {
  const { cart, addToCart, removeFromCart, cartCount } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getAllProducts();
        setProducts(response.data); // API already returns a list of ProductResponseDTO
      } catch (err) {
        setError("Failed to load products. Please try again.");
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const cartTotal = products.reduce(
    (sum, p) => sum + (cart[p.id] || 0) * p.price,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="px-10 py-8">
        <h2 className="text-5xl font-bold mb-1 text-center">Our Products</h2>
        <p className="text-gray-500 mb-6 text-center">
          Discover our amazing collection
        </p>

        <div className="flex justify-end mb-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-lg font-medium">
            Cart ({cartCount}) ${cartTotal.toFixed(2)}
          </button>
        </div>

        {loading && <p className="text-center text-gray-500">Loading products...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow hover:shadow-lg transition p-6 flex flex-col h-full"
              >
                <img
                  src={product.image || "/images/placeholder.jpg"} // fallback image
                  alt={product.name}
                  className="rounded-lg mb-4 h-56 object-cover"
                />
                <h3 className="text-lg font-semibold">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{product.description}</p>
                <p className="font-bold">${Number(product.price).toFixed(2)}</p>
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
        )}
      </main>
    </div>
  );
}
