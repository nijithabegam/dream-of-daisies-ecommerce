import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link to={category.to} className="category-card" style={{ '--category-image': `url("${category.image}")` }}>
      <div className="category-card-content"><span>{category.eyebrow}</span><h3>{category.name}</h3><span className="category-explore">Explore <ArrowUpRight size={17} /></span></div>
    </Link>
  );
}
