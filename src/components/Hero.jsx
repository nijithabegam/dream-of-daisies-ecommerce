import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-image" />
      <div className="container hero-content">
        <span className="eyebrow hero-eyebrow"><span>✿</span> A flower-full kind of feeling</span>
        <h1>Let Nature<br /><i>Enhance Your Glow.</i></h1>
        <p>Discover nature-inspired skincare and self-care essentials crafted to bring a little floral beauty into your everyday routine.</p>
        <div className="hero-actions"><Link className="button button-primary" to="/women">Explore Collection <ArrowRight size={16} /></Link><Link className="button button-outline" to="/women">Shop Now</Link></div>
        <a className="hero-scroll" href="#collections"><ArrowDown size={16} /> Explore the little things</a>
      </div>
      <div className="hero-note"><span>✿</span><span>Inspired by<br />the wildflower</span></div>
    </section>
  );
}
