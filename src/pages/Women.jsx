import React from 'react';
import { products } from '../data/products.js';
import CollectionPage from './CollectionPage.jsx';

export default function Women() {
  return <CollectionPage title="Bloom with Beauty" description="Explore our flower-inspired skincare and self-care collection." category="Women" image="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1800&q=90" note="Lavender Soap and Pink Rose Lip Balm are Dream of Daisies products. Other products are demonstrations only." products={products.filter((product) => product.category === 'women')} />;
}
