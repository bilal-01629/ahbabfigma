"use client";

import React, { useState } from "react";

// Dummy data
const categories = [
  {
    id: 1,
    name: "Paints",
    description: "Premium acrylic, oil, and watercolor paints",
    icon: "🎨",
    color: "bg-pink-100 hover:bg-pink-200",
  },
  {
    id: 2,
    name: "Brushes",
    description: "Professional artist brushes for every technique",
    icon: "🖌️",
    color: "bg-purple-100 hover:bg-purple-200",
  },
  {
    id: 3,
    name: "Canvases",
    description: "Stretched canvases in various sizes",
    icon: "🖼️",
    color: "bg-blue-100 hover:bg-blue-200",
  },
  {
    id: 4,
    name: "Colour Palettes",
    description: "Artist palettes for mixing colors",
    icon: "🎭",
    color: "bg-yellow-100 hover:bg-yellow-200",
  },
  {
    id: 5,
    name: "Easels / Canvas Stand",
    description: "Studio easels and portable stands",
    icon: "🪑",
    color: "bg-green-100 hover:bg-green-200",
  },
  {
    id: 6,
    name: "Medium & Varnish",
    description: "Painting mediums, varnishes, and finishes",
    icon: "🧪",
    color: "bg-indigo-100 hover:bg-indigo-200",
  },
  {
    id: 7,
    name: "Decoupage Paper",
    description: "Decorative papers for art projects",
    icon: "📄",
    color: "bg-orange-100 hover:bg-orange-200",
  },
  {
    id: 8,
    name: "Stencil",
    description: "Reusable stencils for patterns and designs",
    icon: "✂️",
    color: "bg-teal-100 hover:bg-teal-200",
  },
  {
    id: 9,
    name: "Lippan Art Supplies",
    description: "Materials for traditional Lippan art",
    icon: "✨",
    color: "bg-rose-100 hover:bg-rose-200",
  },
  {
    id: 10,
    name: "Art Pads & Paper",
    description: "Sketchbooks and drawing paper pads",
    icon: "📓",
    color: "bg-cyan-100 hover:bg-cyan-200",
  },
  {
    id: 11,
    name: "Drawing Supplies",
    description: "Pencils, charcoal, and drawing tools",
    icon: "✏️",
    color: "bg-gray-100 hover:bg-gray-200",
  },
  {
    id: 12,
    name: "Pens",
    description: "Fine liners, markers, and calligraphy pens",
    icon: "✒️",
    color: "bg-violet-100 hover:bg-violet-200",
  },
  {
    id: 13,
    name: "Sculpture Materials",
    description: "Clay, modeling tools, and sculpting supplies",
    icon: "🗿",
    color: "bg-amber-100 hover:bg-amber-200",
  },
  {
    id: 14,
    name: "Calligraphy",
    description: "Calligraphy pens, inks, and practice sheets",
    icon: "🖋️",
    color: "bg-lime-100 hover:bg-lime-200",
  },
  {
    id: 15,
    name: "Art Accessories",
    description: "Palette knives, sponges, and art tools",
    icon: "🛠️",
    color: "bg-sky-100 hover:bg-sky-200",
  },
  {
    id: 16,
    name: "Painting Art Sets",
    description: "Complete painting sets for beginners",
    icon: "🎁",
    color: "bg-pink-100 hover:bg-pink-200",
  },
  {
    id: 17,
    name: "Stationery",
    description: "Notebooks, planners, and writing supplies",
    icon: "📝",
    color: "bg-emerald-100 hover:bg-emerald-200",
  },
];

const featuredProducts = [
  {
    id: 1,
    name: "Professional Acrylic Paint Set",
    price: "$29.99",
    imageColor: "bg-gradient-to-br from-pink-400 to-rose-500",
  },
  {
    id: 2,
    name: "Premium Artist Brush Collection",
    price: "$39.99",
    imageColor: "bg-gradient-to-br from-purple-400 to-indigo-500",
  },
  {
    id: 3,
    name: "Stretched Canvas 12x16 Pack",
    price: "$24.99",
    imageColor: "bg-gradient-to-br from-blue-400 to-cyan-500",
  },
  {
    id: 4,
    name: "Watercolor Palette 24 Colors",
    price: "$34.99",
    imageColor: "bg-gradient-to-br from-yellow-400 to-orange-500",
  },
];

const blogPosts = [
  {
    id: 1,
    title: "How to Choose the Right Brushes",
    category: "Tutorial",
  },
  {
    id: 2,
    title: "A Beginner's Guide to Acrylic Painting",
    category: "Guide",
  },
  {
    id: 3,
    title: "5 Sketchbook Ideas to Boost Creativity",
    category: "Inspiration",
  },
];

// Header Component
const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <div className="text-2xl font-bold text-gray-900">ArtCraft Studio</div>

        {/* Desktop Navigation */}
        <div className="hidden items-center space-x-8 md:flex">
          <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
            Home
          </a>
          <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
            Shop
          </a>
          <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
            Categories
          </a>
          <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
            About
          </a>
          <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
            Contact
          </a>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-4">
          <button
            aria-label="Search"
            className="p-2 text-gray-700 hover:text-gray-900 transition-colors"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            aria-label="Shopping Cart"
            className="p-2 text-gray-700 hover:text-gray-900 transition-colors"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </button>
          <button
            aria-label="User Account"
            className="hidden p-2 text-gray-700 hover:text-gray-900 transition-colors md:block"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
          {/* Mobile Menu Button */}
          <button
            aria-label="Toggle menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-gray-700 hover:text-gray-900 transition-colors md:hidden"
          >
            {isMobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-gray-200 bg-white md:hidden">
          <div className="flex flex-col space-y-4 px-4 py-4">
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Shop
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Categories
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              About
            </a>
            <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

// Hero Component
const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-pink-50 via-white to-purple-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl xl:text-6xl">
              Bring Your Art To Life
            </h1>
            <p className="mb-8 text-lg text-gray-600 lg:text-xl">
              Discover premium art supplies and stationery to fuel your creativity. From professional paints to elegant writing tools, we have everything you need for your next masterpiece.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <button className="rounded-full bg-pink-600 px-8 py-4 text-lg font-semibold text-white transition-all duration-200 hover:bg-pink-700 hover:shadow-lg">
                Shop Art Supplies
              </button>
              <button className="rounded-full border-2 border-gray-900 px-8 py-4 text-lg font-semibold text-gray-900 transition-all duration-200 hover:bg-gray-900 hover:text-white">
                Browse Categories
              </button>
            </div>
          </div>

          {/* Right Content - Hero Product Collage */}
          <div className="flex justify-center lg:justify-end">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-gradient-to-br from-pink-400 to-rose-500 p-6 shadow-xl">
                <div className="mb-4 h-32 w-full rounded-lg bg-white/20"></div>
                <h3 className="mb-2 font-semibold text-white">Acrylic Set</h3>
                <p className="text-white/90">$29.99</p>
              </div>
              <div className="mt-8 rounded-2xl bg-gradient-to-br from-purple-400 to-indigo-500 p-6 shadow-xl">
                <div className="mb-4 h-32 w-full rounded-lg bg-white/20"></div>
                <h3 className="mb-2 font-semibold text-white">Brush Pack</h3>
                <p className="text-white/90">$39.99</p>
              </div>
              <div className="col-span-2 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 p-6 shadow-xl">
                <div className="mb-4 h-32 w-full rounded-lg bg-white/20"></div>
                <h3 className="mb-2 font-semibold text-white">Canvas Bundle</h3>
                <p className="text-white/90">$24.99</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Category Grid Component
const CategoryGrid = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
            Shop by Category
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Explore our curated collection of art supplies and stationery, organized by category for easy browsing.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`group relative overflow-hidden rounded-xl border-2 border-transparent ${category.color} p-6 transition-all duration-200 hover:scale-105 hover:shadow-lg`}
            >
              <div className="mb-4 text-4xl">{category.icon}</div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                {category.name}
              </h3>
              <p className="text-sm text-gray-600">{category.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Featured Products Component
const FeaturedProducts = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
            Featured Art Essentials
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Handpicked favorites from our collection, perfect for artists of all levels.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-xl bg-white shadow-md transition-all duration-200 hover:shadow-xl"
            >
              <div className={`h-64 ${product.imageColor} flex items-center justify-center`}>
                <div className="h-40 w-40 rounded-lg bg-white/20"></div>
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  {product.name}
                </h3>
                <p className="mb-4 text-xl font-bold text-pink-600">{product.price}</p>
                <button className="w-full rounded-lg bg-gray-900 px-4 py-2 font-semibold text-white transition-all duration-200 hover:bg-gray-800">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Highlight Strip Component
const HighlightStrip = () => {
  const highlights = [
    { icon: "✓", text: "Authentic art supplies" },
    { icon: "🚚", text: "Fast delivery" },
    { icon: "🔒", text: "Secure checkout" },
    { icon: "💬", text: "Customer support" },
  ];

  return (
    <section className="border-y border-gray-200 bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {highlights.map((highlight, index) => (
            <div key={index} className="flex flex-col items-center text-center md:flex-row md:text-left">
              <div className="mb-2 text-2xl md:mb-0 md:mr-3">{highlight.icon}</div>
              <span className="font-medium text-gray-700">{highlight.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Blog Strip Component
const BlogStrip = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 lg:text-4xl">
            Get Inspired
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Discover tips, tutorials, and inspiration to enhance your artistic journey.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-white p-6 transition-all duration-200 hover:shadow-lg"
            >
              <div className="mb-4 h-48 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100"></div>
              <span className="mb-2 inline-block text-sm font-semibold text-pink-600">
                {post.category}
              </span>
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-pink-600 transition-colors">
                {post.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo + Description */}
          <div>
            <h3 className="mb-4 text-2xl font-bold text-white">ArtCraft Studio</h3>
            <p className="mb-4 text-sm leading-relaxed">
              Your trusted source for premium art supplies and stationery. Empowering creativity with quality materials since day one.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">Shop</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Categories</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">About</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">FAQ</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Shipping</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Returns</a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Social */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                </svg>
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} ArtCraft Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main HomePage Component
export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <HighlightStrip />
      <BlogStrip />
      <Footer />
    </main>
  );
}
