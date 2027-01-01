import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer.jsx';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Men from './pages/Men.jsx';
import Women from './pages/Women.jsx';
import Kids from './pages/Kids.jsx';
import Login from './pages/Login.jsx';
import Cart from './pages/Cart.jsx';
import { useCart } from './context/CartContext.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function CartNotice() {
  const { notice, dismissNotice } = useCart();
  if (!notice) return null;
  return <div className="toast" role="status"><span>✿</span>{notice}<button onClick={dismissNotice} aria-label="Dismiss confirmation">×</button></div>;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <CartNotice />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/men" element={<Men />} />
          <Route path="/women" element={<Women />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
