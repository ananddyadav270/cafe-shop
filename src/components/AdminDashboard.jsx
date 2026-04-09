import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AdminDashboard.css';

const API = 'http://localhost:5000/api';

const DEFAULT_MENU = [
  { name: 'Darjeeling First Flush', price: '₹515', category: 'Tea' },
  { name: 'Jasmine Dragon Pearls', price: '₹620', category: 'Tea' },
  { name: 'Roasted Oolong · Dong Ding', price: '₹490', category: 'Tea' },
  { name: 'Moroccan Mint', price: '₹400', category: 'Tea' },
  { name: 'Rooibos Chai (caffeine-free)', price: '₹430', category: 'Tea' },
  { name: 'Matcha Ceremonial Grade', price: '₹655', category: 'Tea' },
  { name: 'Espresso (single)', price: '₹325', category: 'Coffee' },
  { name: 'Americano', price: '₹375', category: 'Coffee' },
  { name: 'Cappuccino', price: '₹455', category: 'Coffee' },
  { name: 'Flat White', price: '₹470', category: 'Coffee' },
  { name: 'Cold Brew (12h steep)', price: '₹430', category: 'Coffee' },
  { name: 'Ethiopia Yirgacheffe Pour-over', price: '₹565', category: 'Coffee' },
  { name: 'Honey Lavender Latte', price: '₹570', category: 'Special' },
  { name: 'Golden Milk Turmeric Tea', price: '₹540', category: 'Special' },
  { name: 'Earl Grey Cream (iced)', price: '₹515', category: 'Special' },
  { name: 'Espresso Tonic & Yuzu', price: '₹600', category: 'Special' },
  { name: 'Matcha Cloud (oat foam)', price: '₹620', category: 'Special' },
  { name: 'Affogato (vanilla bean gelato)', price: '₹705', category: 'Special' },
];

const STATUS_COLORS = {
  pending: '#f39c12',
  confirmed: '#3498db',
  preparing: '#9b59b6',
  ready: '#27ae60',
  delivered: '#95a5a6',
};

const STATUS_OPTIONS = ['pending', 'confirmed', 'preparing', 'ready', 'delivered'];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [editProduct, setEditProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', category: 'Tea', popular: false });
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [searchOrder, setSearchOrder] = useState('');
  // Price manager state
  const [menuPrices, setMenuPrices] = useState(DEFAULT_MENU);
  const [editingPrice, setEditingPrice] = useState(null); // { index, value }
  const [priceFilter, setPriceFilter] = useState('All');
  const [priceSaved, setPriceSaved] = useState(false);

  // Auth guard
  useEffect(() => {
    if (!sessionStorage.getItem('adminAuth')) navigate('/admin');
  }, [navigate]);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await axios.get(`${API}/orders`);
      setOrders(res.data);
    } catch { /* ignore */ }
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await axios.get(`${API}/products`);
      setProducts(res.data);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchOrders(), fetchProducts()]).finally(() => setLoading(false));
  }, [fetchOrders, fetchProducts]);

  const updateOrderStatus = async (id, status) => {
    await axios.put(`${API}/orders/${id}`, { status });
    setOrders(prev => prev.map(o => o._id === id ? { ...o, status } : o));
    if (selectedOrder?._id === id) setSelectedOrder(prev => ({ ...prev, status }));
  };

  const deleteOrder = async (id) => {
    if (!window.confirm('Delete this order?')) return;
    await axios.delete(`${API}/orders/${id}`);
    setOrders(prev => prev.filter(o => o._id !== id));
    setSelectedOrder(null);
  };

  const saveProduct = async () => {
    if (!editProduct.name || !editProduct.price) return;
    await axios.put(`${API}/products/${editProduct._id}`, editProduct);
    setProducts(prev => prev.map(p => p._id === editProduct._id ? editProduct : p));
    setEditProduct(null);
  };

  const addProduct = async () => {
    if (!newProduct.name || !newProduct.price) return;
    const res = await axios.post(`${API}/products`, newProduct);
    setProducts(prev => [...prev, res.data]);
    setNewProduct({ name: '', price: '', category: 'Tea', popular: false });
    setShowAddProduct(false);
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await axios.delete(`${API}/products/${id}`);
    setProducts(prev => prev.filter(p => p._id !== id));
  };

  const logout = () => {
    sessionStorage.removeItem('adminAuth');
    navigate('/admin');
  };

  const saveMenuPrice = (index) => {
    if (!editingPrice) return;
    const updated = [...menuPrices];
    updated[index] = { ...updated[index], price: editingPrice.value };
    setMenuPrices(updated);
    setEditingPrice(null);
    setPriceSaved(true);
    setTimeout(() => setPriceSaved(false), 2500);
  };

  const filteredOrders = orders.filter(o =>
    o.customerName?.toLowerCase().includes(searchOrder.toLowerCase()) ||
    o.phone?.includes(searchOrder)
  );

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    preparing: orders.filter(o => o.status === 'preparing').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
  };

  if (loading) return (
    <div className="admin-loading">
      <i className="fas fa-mug-hot fa-spin"></i>
      <p>Loading dashboard...</p>
    </div>
  );

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <i className="fas fa-leaf"></i>
          <span>SereniTea</span>
        </div>
        <nav className="sidebar-nav">
          {[
            { id: 'orders', icon: 'receipt', label: 'Orders' },
            { id: 'products', icon: 'box-open', label: 'Products' },
            { id: 'prices', icon: 'tag', label: 'Prices' },
          ].map(tab => (
            <motion.button
              key={tab.id}
              className={`sidebar-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.97 }}
            >
              <i className={`fas fa-${tab.icon}`}></i>
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </nav>
        <button className="sidebar-logout" onClick={logout}>
          <i className="fas fa-sign-out-alt"></i>
          <span>Logout</span>
        </button>
      </aside>

      {/* Main */}
      <main className="admin-main">
        {/* Top Bar */}
        <div className="admin-topbar">
          <div>
            <h1>{activeTab === 'orders' ? 'Orders' : activeTab === 'products' ? 'Products' : 'Price Manager'}</h1>
            <p>{activeTab === 'orders' ? 'Manage and track all customer orders' : activeTab === 'products' ? 'Manage menu items and prices' : 'Update prices for all menu items'}</p>
          </div>
          <div className="topbar-right">
            <span className="admin-badge"><i className="fas fa-shield-alt"></i> Admin</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* ── ORDERS TAB ── */}
          {activeTab === 'orders' && (
            <motion.div key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {/* Stats */}
              <div className="stats-grid">
                {[
                  { label: 'Total Orders', value: stats.total, icon: 'receipt', color: '#3498db' },
                  { label: 'Pending', value: stats.pending, icon: 'clock', color: '#f39c12' },
                  { label: 'Preparing', value: stats.preparing, icon: 'fire', color: '#9b59b6' },
                  { label: 'Delivered', value: stats.delivered, icon: 'check-circle', color: '#27ae60' },
                ].map((s, i) => (
                  <motion.div key={i} className="stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <div className="stat-icon-wrap" style={{ background: `${s.color}20` }}>
                      <i className={`fas fa-${s.icon}`} style={{ color: s.color }}></i>
                    </div>
                    <div>
                      <div className="stat-val">{s.value}</div>
                      <div className="stat-lbl">{s.label}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Search */}
              <div className="search-bar">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  placeholder="Search by name or phone..."
                  value={searchOrder}
                  onChange={e => setSearchOrder(e.target.value)}
                />
              </div>

              {/* Orders List + Detail */}
              <div className="orders-layout">
                <div className="orders-list">
                  {filteredOrders.length === 0 && <p className="empty-msg">No orders found.</p>}
                  {filteredOrders.map(order => (
                    <motion.div
                      key={order._id}
                      className={`order-row ${selectedOrder?._id === order._id ? 'selected' : ''}`}
                      onClick={() => setSelectedOrder(order)}
                      whileHover={{ x: 3 }}
                    >
                      <div className="order-row-left">
                        <div className="order-customer">{order.customerName}</div>
                        <div className="order-phone"><i className="fas fa-phone"></i> {order.phone}</div>
                        <div className="order-date">{new Date(order.createdAt).toLocaleString()}</div>
                      </div>
                      <div className="order-row-right">
                        <span className="order-total">{order.totalAmount}</span>
                        <span className="status-badge" style={{ background: `${STATUS_COLORS[order.status]}20`, color: STATUS_COLORS[order.status] }}>
                          {order.status}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Order Detail Panel */}
                <AnimatePresence>
                  {selectedOrder && (
                    <motion.div
                      className="order-detail-panel glass"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                    >
                      <div className="detail-header">
                        <h3>Order Details</h3>
                        <button className="close-detail" onClick={() => setSelectedOrder(null)}>
                          <i className="fas fa-times"></i>
                        </button>
                      </div>
                      <div className="detail-customer">
                        <i className="fas fa-user"></i>
                        <div>
                          <strong>{selectedOrder.customerName}</strong>
                          <span>{selectedOrder.phone}</span>
                        </div>
                      </div>
                      {selectedOrder.notes && (
                        <div className="detail-notes">
                          <i className="fas fa-sticky-note"></i> {selectedOrder.notes}
                        </div>
                      )}
                      <div className="detail-items">
                        {selectedOrder.items?.map((item, i) => (
                          <div key={i} className="detail-item">
                            <span>{item.name}</span>
                            <span>×{item.quantity}</span>
                            <span className="gradient-text">{item.price}</span>
                          </div>
                        ))}
                      </div>
                      <div className="detail-total">
                        <span>Total</span>
                        <span className="gradient-text">{selectedOrder.totalAmount}</span>
                      </div>
                      <div className="detail-status-section">
                        <label>Update Status</label>
                        <div className="status-buttons">
                          {STATUS_OPTIONS.map(s => (
                            <button
                              key={s}
                              className={`status-opt-btn ${selectedOrder.status === s ? 'active' : ''}`}
                              style={selectedOrder.status === s ? { background: STATUS_COLORS[s], color: 'white' } : {}}
                              onClick={() => updateOrderStatus(selectedOrder._id, s)}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                      <button className="delete-order-btn" onClick={() => deleteOrder(selectedOrder._id)}>
                        <i className="fas fa-trash"></i> Delete Order
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* ── PRODUCTS TAB ── */}
          {activeTab === 'products' && (
            <motion.div key="products" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="products-header">
                <span>{products.length} products</span>
                <motion.button
                  className="add-product-btn"
                  onClick={() => setShowAddProduct(true)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <i className="fas fa-plus"></i> Add Product
                </motion.button>
              </div>

              <div className="products-table-wrap">
                <table className="products-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Popular</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p._id}>
                        <td>{editProduct?._id === p._id
                          ? <input value={editProduct.name} onChange={e => setEditProduct({ ...editProduct, name: e.target.value })} className="table-input" />
                          : p.name}
                        </td>
                        <td>{editProduct?._id === p._id
                          ? <select value={editProduct.category} onChange={e => setEditProduct({ ...editProduct, category: e.target.value })} className="table-input">
                              {['Tea', 'Coffee', 'Special'].map(c => <option key={c}>{c}</option>)}
                            </select>
                          : <span className={`cat-tag cat-${p.category?.toLowerCase()}`}>{p.category}</span>}
                        </td>
                        <td>{editProduct?._id === p._id
                          ? <input value={editProduct.price} onChange={e => setEditProduct({ ...editProduct, price: e.target.value })} className="table-input" />
                          : <span className="gradient-text">{p.price}</span>}
                        </td>
                        <td>
                          {editProduct?._id === p._id
                            ? <input type="checkbox" checked={editProduct.popular} onChange={e => setEditProduct({ ...editProduct, popular: e.target.checked })} />
                            : p.popular ? <i className="fas fa-fire" style={{ color: '#e74c3c' }}></i> : '—'}
                        </td>
                        <td className="action-cell">
                          {editProduct?._id === p._id ? (
                            <>
                              <button className="action-btn save" onClick={saveProduct}><i className="fas fa-check"></i></button>
                              <button className="action-btn cancel" onClick={() => setEditProduct(null)}><i className="fas fa-times"></i></button>
                            </>
                          ) : (
                            <>
                              <button className="action-btn edit" onClick={() => setEditProduct({ ...p })}><i className="fas fa-edit"></i></button>
                              <button className="action-btn delete" onClick={() => deleteProduct(p._id)}><i className="fas fa-trash"></i></button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                    {products.length === 0 && (
                      <tr><td colSpan={5} className="empty-msg">No products yet. Add some!</td></tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Add Product Modal */}
              <AnimatePresence>
                {showAddProduct && (
                  <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddProduct(false)}>
                    <motion.div className="modal-card glass" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={e => e.stopPropagation()}>
                      <h3><i className="fas fa-plus-circle"></i> Add New Product</h3>
                      <div className="modal-form">
                        <div className="modal-form-group">
                          <label>Name</label>
                          <input type="text" placeholder="Product name" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} />
                        </div>
                        <div className="modal-form-group">
                          <label>Price</label>
                          <input type="text" placeholder="e.g. ₹450" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} />
                        </div>
                        <div className="modal-form-group">
                          <label>Category</label>
                          <select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}>
                            {['Tea', 'Coffee', 'Special'].map(c => <option key={c}>{c}</option>)}
                          </select>
                        </div>
                        <div className="modal-form-group checkbox-group">
                          <label>
                            <input type="checkbox" checked={newProduct.popular} onChange={e => setNewProduct({ ...newProduct, popular: e.target.checked })} />
                            Mark as Popular
                          </label>
                        </div>
                      </div>
                      <div className="modal-actions">
                        <button className="modal-btn cancel" onClick={() => setShowAddProduct(false)}>Cancel</button>
                        <button className="modal-btn save" onClick={addProduct}><i className="fas fa-plus"></i> Add Product</button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ── PRICES TAB ── */}
          {activeTab === 'prices' && (
            <motion.div key="prices" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>

              {priceSaved && (
                <motion.div className="price-saved-toast" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <i className="fas fa-check-circle"></i> Price updated successfully!
                </motion.div>
              )}

              {/* Category filter */}
              <div className="price-filter-row">
                {['All', 'Tea', 'Coffee', 'Special'].map(cat => (
                  <button
                    key={cat}
                    className={`price-filter-btn ${priceFilter === cat ? 'active' : ''}`}
                    onClick={() => setPriceFilter(cat)}
                  >
                    {cat === 'Tea' && <i className="fas fa-leaf"></i>}
                    {cat === 'Coffee' && <i className="fas fa-mug-saucer"></i>}
                    {cat === 'Special' && <i className="fas fa-star"></i>}
                    {cat === 'All' && <i className="fas fa-border-all"></i>}
                    {cat}
                  </button>
                ))}
              </div>

              <div className="price-cards-grid">
                {menuPrices
                  .filter(item => priceFilter === 'All' || item.category === priceFilter)
                  .map((item, i) => {
                    const realIndex = menuPrices.findIndex(m => m.name === item.name);
                    const isEditing = editingPrice?.index === realIndex;
                    return (
                      <motion.div
                        key={item.name}
                        className="price-card"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        whileHover={{ y: -3 }}
                      >
                        <div className="price-card-left">
                          <div className={`price-cat-dot cat-${item.category.toLowerCase()}`}></div>
                          <div>
                            <div className="price-item-name">{item.name}</div>
                            <div className={`price-cat-label cat-${item.category.toLowerCase()}`}>{item.category}</div>
                          </div>
                        </div>
                        <div className="price-card-right">
                          {isEditing ? (
                            <div className="price-edit-row">
                              <input
                                className="price-edit-input"
                                value={editingPrice.value}
                                onChange={e => setEditingPrice({ ...editingPrice, value: e.target.value })}
                                autoFocus
                                onKeyDown={e => { if (e.key === 'Enter') saveMenuPrice(realIndex); if (e.key === 'Escape') setEditingPrice(null); }}
                              />
                              <button className="action-btn save" onClick={() => saveMenuPrice(realIndex)}><i className="fas fa-check"></i></button>
                              <button className="action-btn cancel" onClick={() => setEditingPrice(null)}><i className="fas fa-times"></i></button>
                            </div>
                          ) : (
                            <div className="price-display-row">
                              <span className="price-value gradient-text">{item.price}</span>
                              <button
                                className="price-edit-btn"
                                onClick={() => setEditingPrice({ index: realIndex, value: item.price })}
                              >
                                <i className="fas fa-pen"></i> Edit
                              </button>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
