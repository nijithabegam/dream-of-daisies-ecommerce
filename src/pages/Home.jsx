import { ArrowRight, Flower2, Heart, Leaf, Sparkles } from 'lucide-react';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard.jsx';
import Hero from '../components/Hero.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { featuredProducts } from '../data/products.js';

const categories = [
  { name: 'Men', eyebrow: 'Simple rituals', to: '/men', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=800&q=85' },
  { name: 'Women', eyebrow: 'A little flower power', to: '/women', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85' },
  { name: 'Kids', eyebrow: 'Little moments', to: '/kids', image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=85' },
];

const features = [
  { title: 'Nature-Inspired', text: 'Rooted in the little wonders found in nature.', icon: Leaf },
  { title: 'Thoughtfully Crafted', text: 'Made with care, and a little extra thought.', icon: Flower2 },
  { title: 'Everyday Self-Care', text: 'Simple rituals to make an ordinary day lovely.', icon: Heart },
  { title: 'Beauty in Simplicity', text: 'A softer, more thoughtful kind of routine.', icon: Sparkles },
];

function Newsletter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function subscribe(event) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage('Please enter a valid email address.');
      return;
    }
    setMessage('Thanks for your interest! Newsletter signup is a demo and no email was saved.');
    setEmail('');
  }

  return (
    <section className="newsletter">
      <div className="newsletter-flower">✿</div>
      <div className="newsletter-inner">
        <span className="eyebrow">A note from our garden</span>
        <h2>Stay in Bloom!</h2>
        <p>Subscribe to receive product updates, special offers and skincare inspiration.</p>
        <form className="newsletter-form" onSubmit={subscribe} noValidate>
          <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
          <input id="newsletter-email" type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} />
          <button className="button button-primary" type="submit">Subscribe <ArrowRight size={16} /></button>
        </form>
        <p className="form-message" aria-live="polite">{message}</p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section container" id="collections">
        <div className="section-heading"><div><span className="eyebrow">Find your kind of bloom</span><h2>A little something <i>for everyone</i></h2></div><p>Thoughtful everyday rituals, for every lovely version of you.</p></div>
        <div className="category-grid">{categories.map((category) => <CategoryCard category={category} key={category.to} />)}</div>
      </section>
      <section className="section featured-section">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">Handpicked with love</span><h2>Little things, <i>lovely rituals</i></h2></div><Link className="underlined-link" to="/women">Explore the collection <ArrowRight size={16} /></Link></div>
          <div className="product-grid">{featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        </div>
      </section>
      <section className="about-section">
        <div className="about-photo"><img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85" alt="Soft pink and white flowers in a sunlit garden" loading="lazy" /><span className="about-stamp">Rooted in<br />nature <i>✿</i></span></div>
        <div className="about-copy"><span className="eyebrow">A little about us</span><h2>Inspired by Nature,<br /><i>Made for Your Glow.</i></h2><p>Dream of Daisies celebrates the beauty of nature through flower-inspired skincare and self-care products. Our vision is to make everyday skincare feel like a beautiful natural experience.</p><Link className="underlined-link" to="/women">Discover our collection <ArrowRight size={16} /></Link></div>
      </section>
      <section className="section container why-section">
        <div className="section-heading centered-heading"><div><span className="eyebrow">The Daisy difference</span><h2>Little joys, <i>every day</i></h2></div></div>
        <div className="feature-grid">{features.map(({ title, text, icon: Icon }) => <article className="feature-card" key={title}><span className="feature-icon"><Icon size={22} strokeWidth={1.5} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <Newsletter />
    </>
  );
}
