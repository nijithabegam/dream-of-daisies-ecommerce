import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';

export default function CollectionPage({ title, description, category, image, note, products }) {
  return (
    <section className="collection-page">
      <div className="collection-banner" style={{ '--collection-image': `url("${image}")` }}>
        <div className="container collection-banner-content"><span className="eyebrow">Dream of Daisies · {category}</span><h1>{title}</h1><p>{description}</p><Link className="collection-back" to="/">← Back to our garden</Link></div>
      </div>
      <div className="container collection-content">
        {note && <p className="collection-note">{note}</p>}
        <div className="collection-toolbar"><span>{products.length} little lovelies</span><span>Made for everyday rituals <i>✿</i></span></div>
        <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </div>
    </section>
  );
}
