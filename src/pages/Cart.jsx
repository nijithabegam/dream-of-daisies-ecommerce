import React from 'react';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export default function Cart() {
  const { cart, itemCount, subtotal, updateQuantity, removeFromCart } = useCart();

  return (
    <section className="cart-page container">
      <div className="cart-heading"><span className="eyebrow">Your little collection</span><h1>Shopping <i>Bag</i></h1><p>{itemCount} {itemCount === 1 ? 'item' : 'items'} in your bag</p></div>
      {cart.length === 0 ? (
        <div className="empty-cart"><span className="empty-cart-icon"><ShoppingBag size={32} strokeWidth={1.3} /></span><span className="eyebrow">Room for a little something</span><h2>Your bag is taking a <i>little breather.</i></h2><p>Find a lovely little ritual to make it feel at home.</p><Link className="button button-primary" to="/women"><ArrowLeft size={16} /> Explore the collection</Link></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info"><h2>{item.name}</h2>{item.weight && <span>{item.weight}</span>}{item.demo && <span className="cart-demo">Demonstration product</span>}<p>{currency.format(item.price)}</p></div>
                <div className="quantity-control" aria-label={`Quantity for ${item.name}`}><button aria-label={`Decrease ${item.name} quantity`} onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button></div>
                <strong className="cart-line-total">{currency.format(item.price * item.quantity)}</strong>
                <button className="remove-item" onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={17} /></button>
              </article>
            ))}
            <Link className="underlined-link cart-continue" to="/women"><ArrowLeft size={16} /> Continue shopping</Link>
          </div>
          <aside className="order-summary"><span className="eyebrow">A little summary</span><h2>Your total</h2><div className="summary-row"><span>Subtotal · {itemCount} {itemCount === 1 ? 'item' : 'items'}</span><strong>{currency.format(subtotal)}</strong></div><div className="summary-row"><span>Shipping</span><span>Calculated separately</span></div><div className="summary-total"><span>Total</span><strong>{currency.format(subtotal)}</strong></div><p>This portfolio demo does not process orders or payments.</p><Link className="button button-primary summary-button" to="/women">Keep exploring <span>→</span></Link></aside>
        </div>
      )}
    </section>
  );
}
