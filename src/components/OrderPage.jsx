import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './OrderPage.css';

const menuItems = [
  // Teas
  { id: 1, name: 'Darjeeling First Flush', price: '₹515', category: 'Tea', popular: true },
  { id: 2, name: 'Jasmine Dragon Pearls', price: '₹620', category: 'Tea', popular: true },
  { id: 3, name: 'Roasted Oolong · Dong Ding', price: '₹490', category: 'Tea' },
  { id: 4, name: 'Moroccan Mint', price: '₹400', category: 'Tea' },
  { id: 5, name: 'Rooibos Chai (caffeine-free)', price: '₹430', category: 'Tea' },
  { id: 6, name: 'Matcha Ceremonial Grade', price: '₹655', category: 'Tea', popular: true },
  // Coffee
  { id: 7, name: 'Espresso (single)', price: '₹325', category: 'Coffee' },
  { id: 8, name: 'Americano', price: '₹375', category: 'Coffee' },
  { id: 9, name: 'Cappuccino', price: '₹455', category: 'Coffee', popular: true },
  { id: 10, name: 'Flat White', price: '₹470', category: 'Coffee' },
  { id: 11, name: 'Cold Brew (12h steep)', price: '₹430', category: 'Coffee' },
  { id: 12, name: 'Ethiopia Yirgacheffe Pour-over', price: '₹565', category: 'Coffee', popular: true },
  // Specials
  { id: 13, name: 'Honey Lavender Latte', price: '₹570', category: 'Special', popular: true },
  { id: 14, name: 'Golden Milk Turmeric Tea', price: '₹540', category: 'Special' },
  { id: 15, name: 'Earl Grey Cream (iced)', price: '₹515', category: 'Special' },
  { id: 16, name: 'Espresso Tonic & Yuzu', price: '₹600', category: 'Special' },
  { id: 17, name: 'Matcha Cloud (oat foam)', price: '₹620', category: 'Special', popular: true },
  { id: 18, name: 'Affogato (vanilla bean gelato)', price: '₹705', category: 'Special' },
];

const categories = ['All', 'Tea', 'Coffee', 'Special'];

export default function OrderPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({ customerName: '', phone: '', notes: '' });
  const [step, setStep] = useState('menu'); // menu | checkout | success
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const filtered = activeCategory === 'All' ? menuItems : menuItems.filter(i => i.category === activeCategory);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) return prev.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === id);
      if (existing?.quantity === 1) return prev.filter(c => c.id !== id);
      return prev.map(c => c.id === id ? { ...c, quantity: c.quantity - 1 } : c);
    });
  };

  const getQty = (id) => cart.find(c => c.id === id)?.quantity || 0;

  const totalAmount = cart.reduce((sum, item) => {
    const num = parseInt(item.price.replace(/[^0-9]/g, ''));
    return sum + num * item.quantity;
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customerName || !form.phone) { setError('Please fill all required fields.'); return; }
    setLoading(true);
    setError('');
    try {
      await axios.post('http://localhost:5000/api/orders', {
        customerName: form.customerName,
        phone: form.phone,
        notes: form.notes,
        items: cart.map(c => ({ name: c.name, price: c.price, quantity: c.quantity })),
        totalAmount: `₹${totalAmount}`
      });
      setStep('success');
    } catch {
      setError('Failed to place order. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="order-page">
      {/* Header */}
      <motion.div className="order-header" initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }}>
        <button className="back-btn" onClick={() => navigate('/')}>
          <i className="fas fa-arrow-left"></i> Back
        </button>
        <div className="order-logo">
          <i className="fas fa-leaf"></i>
          <span className="gradient-text">SereniTea</span>
        </div>
        <div className="order-header-right">
          <motion.button
            className="admin-access-btn"
            onClick={() => navigate('/admin')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <i className="fas fa-shield-alt"></i>
            Admin
          </motion.button>
          <div className="cart-summary-badge" onClick={() => cart.length && setStep('checkout')}>
            <i className="fas fa-shopping-bag"></i>
            {cart.length > 0 && <span className="cart-count">{cart.reduce((s, c) => s + c.quantity, 0)}</span>}
          </div>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {step === 'menu' && (
          <motion.div key="menu" className="order-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="order-hero-text">
              <h1>Order <span className="gradient-text">Online</span></h1>
              <p>Pick your favourites and we'll have them ready for you</p>
            </div>

            {/* Category Filter */}
            <div className="order-categories">
              {categories.map(cat => (
                <motion.button
                  key={cat}
                  className={`order-cat-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {cat === 'Tea' && <i className="fas fa-leaf"></i>}
                  {cat === 'Coffee' && <i className="fas fa-mug-saucer"></i>}
                  {cat === 'Special' && <i className="fas fa-star"></i>}
                  {cat === 'All' && <i className="fas fa-border-all"></i>}
                  {cat}
                </motion.button>
              ))}
            </div>

            {/* Items Grid */}
            <div className="order-items-grid">
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="order-item-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(31,62,44,0.15)' }}
                >
                  <div className="item-icon-wrap">
                    {item.category === 'Tea' && <i className="fas fa-leaf"></i>}
                    {item.category === 'Coffee' && <i className="fas fa-mug-saucer"></i>}
                    {item.category === 'Special' && <i className="fas fa-star"></i>}
                  </div>
                  <div className="item-info">
                    <span className="item-name-order">{item.name}</span>
                    {item.popular && <span className="popular-tag"><i className="fas fa-fire"></i> Popular</span>}
                    <span className="item-price-order gradient-text">{item.price}</span>
                  </div>
                  <div className="item-qty-controls">
                    {getQty(item.id) > 0 ? (
                      <>
                        <motion.button className="qty-btn minus" onClick={() => removeFromCart(item.id)} whileTap={{ scale: 0.9 }}>
                          <i className="fas fa-minus"></i>
                        </motion.button>
                        <span className="qty-num">{getQty(item.id)}</span>
                        <motion.button className="qty-btn plus" onClick={() => addToCart(item)} whileTap={{ scale: 0.9 }}>
                          <i className="fas fa-plus"></i>
                        </motion.button>
                      </>
                    ) : (
                      <motion.button className="add-btn" onClick={() => addToCart(item)} whileTap={{ scale: 0.95 }}>
                        <i className="fas fa-plus"></i> Add
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Floating Cart Bar */}
            <AnimatePresence>
              {cart.length > 0 && (
                <motion.div
                  className="floating-cart-bar"
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 100, opacity: 0 }}
                >
                  <div className="cart-bar-info">
                    <span>{cart.reduce((s, c) => s + c.quantity, 0)} items</span>
                    <span className="cart-bar-total gradient-text">₹{totalAmount}</span>
                  </div>
                  <motion.button
                    className="cart-bar-btn"
                    onClick={() => setStep('checkout')}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Proceed to Checkout <i className="fas fa-arrow-right"></i>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {step === 'checkout' && (
          <motion.div key="checkout" className="checkout-content" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
            <div className="checkout-grid">
              {/* Order Summary */}
              <div className="order-summary-card glass">
                <h2><i className="fas fa-receipt"></i> Order Summary</h2>
                <div className="summary-items">
                  {cart.map(item => (
                    <div key={item.id} className="summary-item">
                      <span className="summary-item-name">{item.name}</span>
                      <span className="summary-item-qty">×{item.quantity}</span>
                      <span className="summary-item-price gradient-text">
                        ₹{parseInt(item.price.replace(/[^0-9]/g, '')) * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span className="gradient-text total-amount">₹{totalAmount}</span>
                </div>
                <button className="edit-order-btn" onClick={() => setStep('menu')}>
                  <i className="fas fa-edit"></i> Edit Order
                </button>
              </div>

              {/* Customer Form */}
              <div className="customer-form-card glass">
                <h2><i className="fas fa-user"></i> Your Details</h2>
                <form onSubmit={handleSubmit} className="customer-form">
                  <div className="form-group">
                    <label>Name <span className="required">*</span></label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      value={form.customerName}
                      onChange={e => setForm({ ...form, customerName: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone <span className="required">*</span></label>
                    <input
                      type="tel"
                      placeholder="Your phone number"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Special Notes</label>
                    <textarea
                      placeholder="Any special requests? (optional)"
                      value={form.notes}
                      onChange={e => setForm({ ...form, notes: e.target.value })}
                      rows={3}
                    />
                  </div>
                  {error && <p className="form-error"><i className="fas fa-exclamation-circle"></i> {error}</p>}
                  <motion.button
                    type="submit"
                    className="place-order-btn"
                    disabled={loading}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {loading ? <><i className="fas fa-spinner fa-spin"></i> Placing...</> : <><i className="fas fa-check-circle"></i> Place Order</>}
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div key="success" className="success-screen" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <motion.div
              className="success-icon"
              animate={{ scale: [0, 1.2, 1], rotate: [0, 10, 0] }}
              transition={{ duration: 0.6 }}
            >
              <i className="fas fa-check-circle"></i>
            </motion.div>
            <h2>Order Placed!</h2>
            <p>Thank you, <strong>{form.customerName}</strong>! Your order is confirmed.</p>
            <p className="success-sub">We'll have it ready soon. Check your phone for updates.</p>
            <div className="success-actions">
              <motion.button className="success-btn primary" onClick={() => navigate('/')} whileHover={{ scale: 1.05 }}>
                <i className="fas fa-home"></i> Back to Home
              </motion.button>
              <motion.button className="success-btn secondary" onClick={() => { setCart([]); setForm({ customerName: '', phone: '', notes: '' }); setStep('menu'); }} whileHover={{ scale: 1.05 }}>
                <i className="fas fa-plus"></i> New Order
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
