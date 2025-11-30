import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">📚 My Library</div>
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/addons">Add-ons</Link> {/* <-- Add this */}
      </div>
    </nav>
  );
}
