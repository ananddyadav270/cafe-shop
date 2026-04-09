import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navigate = useNavigate();
  const location = useLocation();

  const navbarBackground = useTransform(
    scrollY,
    [0, 100],
    ['rgba(255, 255, 255, 0.5)', 'rgba(255, 255, 255, 0.92)']
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Menu', id: 'menu' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      style={{ background: navbarBackground }}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <motion.div
        className="logo"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/')}
      >
        <i className="fas fa-leaf logo-icon"></i>
        <span className="logo-text">
          <span className="gradient-text">Sereni</span>Tea
        </span>
      </motion.div>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((item) => (
          <motion.button
            key={item.label}
            onClick={() => scrollTo(item.id)}
            whileHover={{ scale: 1.08, color: '#a75929' }}
            className="nav-link"
          >
            <span className="nav-link-text">{item.label}</span>
            <span className="nav-link-underline"></span>
          </motion.button>
        ))}
        <motion.button
          className="nav-order-btn"
          onClick={() => { setMenuOpen(false); navigate('/order'); }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <i className="fas fa-shopping-bag"></i>
          Order Online
        </motion.button>
      </div>

      <motion.button
        className="mobile-menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        whileTap={{ scale: 0.9 }}
      >
        <i className={`fas fa-${menuOpen ? 'times' : 'bars'}`}></i>
      </motion.button>
    </motion.nav>
  );
};

export default Navbar;
