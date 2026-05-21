import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [hovered, setHovered] = useState(null);
  const router = useRouter();

  const { cart } = useCart();

  // total cart items
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      router.push(`/products?search=${search}`);
    }
  };

  const linkStyle = (name) => ({
    color: "white",
    textDecoration: "none",
    fontWeight: "500",
    padding: "6px 10px",
    borderRadius: "4px",
    transition: "0.3s",
    backgroundColor:
      hovered === name ? "rgba(255,255,255,0.2)" : "transparent",
  });

  return (
    <nav className="navbar">
      {/* Logo */}
      <h2 className="logo">🛒 MyStore</h2>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="searchForm">
        <input
          type="text"
          placeholder="Search for products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="searchInput"
        />
        <button type="submit" className="searchBtn">
          🔍
        </button>
      </form>

      {/* Menu Links */}
      <div className="navLinks">
        <Link
          href="/"
          style={linkStyle("Home")}
          onMouseEnter={() => setHovered("Home")}
          onMouseLeave={() => setHovered(null)}
        >
          Home
        </Link>

        <Link
          href="/products"
          style={linkStyle("Products")}
          onMouseEnter={() => setHovered("Products")}
          onMouseLeave={() => setHovered(null)}
        >
          Products
        </Link>

        <Link
          href="/cart"
          style={linkStyle("Cart")}
          onMouseEnter={() => setHovered("Cart")}
          onMouseLeave={() => setHovered(null)}
        >
          Cart ({totalItems})
        </Link>

        <Link
          href="/about"
          style={linkStyle("About")}
          onMouseEnter={() => setHovered("About")}
          onMouseLeave={() => setHovered(null)}
        >
          About
        </Link>

        <Link
          href="/contact"
          style={linkStyle("Contact")}
          onMouseEnter={() => setHovered("Contact")}
          onMouseLeave={() => setHovered(null)}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}