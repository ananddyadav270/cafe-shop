import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AdminLogin.css';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ adminId: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/admin/login', form);
      if (res.data.success) {
        sessionStorage.setItem('adminAuth', 'true');
        navigate('/admin/dashboard');
      }
    } catch {
      setError('Invalid Admin ID or Password.');
    }
    setLoading(false);
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-bg">
        <div className="bg-circle c1"></div>
        <div className="bg-circle c2"></div>
        <div className="bg-circle c3"></div>
      </div>

      <motion.div
        className="admin-login-card glass"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      >
        <motion.div
          className="admin-logo"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <i className="fas fa-leaf"></i>
        </motion.div>
        <h1 className="gradient-text">SereniTea</h1>
        <p className="admin-subtitle">Admin Dashboard</p>

        <form onSubmit={handleSubmit} className="admin-form">
          <div className="admin-form-group">
            <label><i className="fas fa-id-badge"></i> Admin ID</label>
            <input
              type="text"
              placeholder="Enter Admin ID"
              value={form.adminId}
              onChange={e => setForm({ ...form, adminId: e.target.value })}
              autoComplete="off"
            />
          </div>
          <div className="admin-form-group">
            <label><i className="fas fa-lock"></i> Password</label>
            <div className="password-input-wrap">
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Enter Password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
              <button type="button" className="toggle-pass" onClick={() => setShowPass(!showPass)}>
                <i className={`fas fa-${showPass ? 'eye-slash' : 'eye'}`}></i>
              </button>
            </div>
          </div>

          {error && (
            <motion.p
              className="admin-error"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <i className="fas fa-exclamation-triangle"></i> {error}
            </motion.p>
          )}

          <motion.button
            type="submit"
            className="admin-login-btn"
            disabled={loading}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {loading
              ? <><i className="fas fa-spinner fa-spin"></i> Signing in...</>
              : <><i className="fas fa-sign-in-alt"></i> Sign In</>
            }
          </motion.button>
        </form>

        <button className="back-home-link" onClick={() => navigate('/')}>
          <i className="fas fa-arrow-left"></i> Back to Home
        </button>
      </motion.div>
    </div>
  );
}
