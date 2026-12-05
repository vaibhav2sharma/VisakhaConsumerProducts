
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { CiShoppingCart } from "react-icons/ci";
import { fetchDataFromApi } from "../../../utils/api";
import { useSelector } from "react-redux";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false);

  const { cartItems = [] } = useSelector((state) => state.cart || {});

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await fetchDataFromApi(
          "/api/categories?populate=*"
        );
        setCategories(data || []);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };

    fetchCategories();
  }, []);

  return (
    <nav className="bg-[#0f172a]/90 backdrop-blur-xl border-b border-white/10 text-white sticky top-0 z-50">
      <div className="flex justify-between items-center h-16 md:h-20 px-5 md:px-10">

        {/* Logo */}
        <Link href="/" className="flex items-center">
          <img
            src="/visakhalogo2.png"
            alt="Visakha Logo"
            className="w-9 h-12 md:w-11 md:h-16 object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/about">About</NavLink>
          <NavLink href="/contact">Contact</NavLink>
          <NavLink href="/product">Products</NavLink>

          {/* Categories */}
          <div
            className="relative"
            onMouseEnter={() => setShowCategoriesDropdown(true)}
            onMouseLeave={() => setShowCategoriesDropdown(false)}
          >
            <button
              onClick={() =>
                setShowCategoriesDropdown(!showCategoriesDropdown)
              }
              className="text-sm font-medium text-gray-200 hover:text-cyan-400 transition-colors py-3"
            >
              Categories <span className="ml-1">⌄</span>
            </button>

            {showCategoriesDropdown && (
              <div className="absolute top-full left-0 min-w-52 bg-[#1e293b] border border-white/10 shadow-2xl rounded-xl py-2 overflow-hidden">
                {categories.length > 0 ? (
                  categories.map((category) => (
                    <Link
                      key={category.id}
                      href={`/category/${category.slug}`}
                      onClick={() => setShowCategoriesDropdown(false)}
                      className="block px-5 py-3 text-gray-200 hover:bg-indigo-500/20 hover:text-cyan-300 transition"
                    >
                      {category.name}
                    </Link>
                  ))
                ) : (
                  <p className="px-5 py-3 text-sm text-gray-400">
                    No categories available
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Cart */}
        <div className="hidden md:flex items-center">
          <Link
            href="/cart"
            className="flex items-center gap-2 hover:text-cyan-400 transition"
          >
            <CiShoppingCart className="text-3xl" />
            <span className="bg-indigo-600 text-white text-xs min-w-6 h-6 flex items-center justify-center rounded-full px-2">
              {cartItems.length}
            </span>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-3xl"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? "×" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-[#111c33] border-t border-white/10 px-6 py-5 space-y-1">
          <MobileNavLink href="/" onClick={() => setIsOpen(false)}>
            Home
          </MobileNavLink>
          <MobileNavLink href="/about" onClick={() => setIsOpen(false)}>
            About
          </MobileNavLink>
          <MobileNavLink href="/contact" onClick={() => setIsOpen(false)}>
            Contact
          </MobileNavLink>
          <MobileNavLink href="/product" onClick={() => setIsOpen(false)}>
            Products
          </MobileNavLink>

          <div>
            <button
              onClick={() =>
                setShowCategoriesDropdown(!showCategoriesDropdown)
              }
              className="w-full text-left py-3 text-gray-200 hover:text-cyan-400"
            >
              Categories {showCategoriesDropdown ? "−" : "+"}
            </button>

            {showCategoriesDropdown && (
              <div className="pl-4 border-l border-indigo-500/50">
                {categories.map((category) => (
                  <MobileNavLink
                    key={category.id}
                    href={`/category/${category.slug}`}
                    onClick={() => {
                      setIsOpen(false);
                      setShowCategoriesDropdown(false);
                    }}
                  >
                    {category.name}
                  </MobileNavLink>
                ))}
              </div>
            )}
          </div>

          <MobileNavLink href="/cart" onClick={() => setIsOpen(false)}>
            <span className="flex items-center gap-2">
              <CiShoppingCart className="text-2xl" />
              Cart ({cartItems.length})
            </span>
          </MobileNavLink>
        </div>
      )}
    </nav>
  );
};

const NavLink = ({ href, children }) => (
  <Link
    href={href}
    className="text-sm font-medium text-gray-200 hover:text-cyan-400 transition-colors"
  >
    {children}
  </Link>
);

const MobileNavLink = ({ href, children, onClick }) => (
  <Link
    href={href}
    onClick={onClick}
    className="block py-3 text-gray-200 hover:text-cyan-400 transition-colors"
  >
    {children}
  </Link>
);

export default Navbar;