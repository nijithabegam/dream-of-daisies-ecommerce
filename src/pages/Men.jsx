import React from 'react';
import { products } from '../data/products.js';
import CollectionPage from './CollectionPage.jsx';

export default function Men() {
  return <CollectionPage title="Skincare for Him" description="Discover simple, nature-inspired self-care essentials." category="Men" image="https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1800&q=90" note="Demo collection: these sample products are for showcase purposes only and are not confirmed Dream of Daisies inventory." products={products.filter((product) => product.category === 'men')} />;
}
