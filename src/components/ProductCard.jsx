import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {product.demo && <span className="product-badge">Demo product</span>}
        <img src={product.image} alt={product.name} loading="lazy" />
        <button className="quick-add" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to bag`}><ShoppingBag size={18} /></button>
      </div>
      <div className="product-info">
        <div className="product-name-row"><h3>{product.name}</h3>{product.weight && <span>{product.weight}</span>}</div>
        <p>{product.description}</p>
        <div className="product-bottom"><strong>₹{product.price}</strong><button className="text-add" onClick={() => addToCart(product)}>Add to bag <span>+</span></button></div>
      </div>
    </article>
  );
}
