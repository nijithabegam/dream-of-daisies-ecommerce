import React from 'react';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="wordmark footer-wordmark" to="/"><span className="wordmark-flower">✿</span><span>DREAM OF <b>DAISIES</b><small>LET NATURE ENHANCE YOUR GLOW</small></span></Link>
          <p>Little rituals, inspired by the beauty all around us.</p>
          <a className="social-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={17} /> Find us on Instagram</a>
        </div>
        <div><h3>Explore</h3><Link to="/">Home</Link><Link to="/women">Our collection</Link><Link to="/login">Your account</Link><Link to="/cart">Shopping bag</Link></div>
        <div><h3>Collections</h3><Link to="/men">Men</Link><Link to="/women">Women</Link><Link to="/kids">Kids</Link></div>
        <div className="footer-contact"><h3>Say hello</h3><a href="mailto:hello@dreamofdaisies.example"><Mail size={15} /> hello@dreamofdaisies.example</a><span><Phone size={15} /> +91 98765 43210</span><span><MapPin size={15} /> Made with care in India</span></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Dream of Daisies. All rights reserved.</span><span>Let Nature Enhance Your Glow. <i>✿</i></span></div>
    </footer>
  );
}
