import React from 'react';
import { products } from '../data/products.js';
import CollectionPage from './CollectionPage.jsx';

export default function Kids() {
  return <CollectionPage title="Little Blooms" description="Explore a gentle-inspired self-care collection for little ones." category="Kids" image="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1800&q=90" note="Demo collection: these sample products are for showcase purposes only and are not confirmed Dream of Daisies inventory." products={products.filter((product) => product.category === 'kids')} />;
}
