import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/men', label: 'Men' },
  { to: '/women', label: 'Women' },
  { to: '/kids', label: 'Kids' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <div className="announcement">A little nature, a little ritual, a lot of you <span>✿</span></div>
      <nav className="navbar container" aria-label="Main navigation">
        <button className="icon-button mobile-menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <Link className="wordmark" to="/" onClick={() => setMenuOpen(false)}>
          <span className="wordmark-flower">✿</span>
          <span>DREAM OF <b>DAISIES</b><small>LET NATURE ENHANCE YOUR GLOW</small></span>
        </Link>
        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/login" className={({ isActive }) => `nav-link mobile-login ${isActive ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>Login</NavLink>
        </div>
        <div className="nav-actions">
          <NavLink to="/login" className={({ isActive }) => `nav-link desktop-login ${isActive ? 'active' : ''}`}>Login</NavLink>
          <Link className="cart-link" to="/cart" aria-label={`Cart, ${itemCount} items`}>
            <ShoppingBag size={21} strokeWidth={1.6} /><span className="cart-label">Cart</span><span className="cart-count">{itemCount}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
