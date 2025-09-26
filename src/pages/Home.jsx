// src/pages/Home.jsx
import Navbar from '../components/Navbar';
import { useState, useEffect } from 'react';

export default function Home() {
  const [userName, setUserName] = useState('User');

  useEffect(() => {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      setUserName(storedName);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#003161] via-[#002244] to-gray-900">
      <Navbar />
      <main className="px-10 py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
            Welcome, {userName} to ECommerce Store
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Your one-stop shop for all electronics and accessories. Browse our amazing collection and enjoy flexible EMI options.
          </p>
          <div className="max-w-2xl mx-auto">
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Discover high-quality products at competitive prices. From wireless headphones to smartwatches, we've got everything you need to elevate your lifestyle.
            </p>
            <a href="/products" className="inline-block bg-white text-[#003161] px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 hover:shadow-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
              Shop Now
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
