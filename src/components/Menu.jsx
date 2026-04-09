import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import MenuCard from './MenuCard';
import './Menu.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const navigate = useNavigate();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const menuData = {
    teas: {
      title: 'Signature Teas',
      icon: 'leaf',
priceRange: 'from ₹375 / cup',
      items: [
{ name: 'Darjeeling First Flush', price: '₹515', popular: true },
{ name: 'Jasmine Dragon Pearls', price: '₹620', popular: true },
{ name: 'Roasted Oolong · Dong Ding', price: '₹490' },
{ name: 'Moroccan Mint', price: '₹400' },
{ name: 'Rooibos Chai (caffeine‑free)', price: '₹430' },
{ name: 'Matcha Ceremonial Grade', price: '₹655', popular: true }
      ],
badge: 'Iced +₹40'
    },
    coffee: {
      title: 'Specialty Coffee',
      icon: 'mug-saucer',
priceRange: 'from ₹325 / espresso',
      items: [
{ name: 'Espresso (single / double)', price: '₹325 / ₹400' },
{ name: 'Americano', price: '₹375' },
{ name: 'Cappuccino · Latte', price: '₹455', popular: true },
{ name: 'Flat White', price: '₹470' },
{ name: 'Cold Brew (12h steep)', price: '₹430' },
{ name: 'Ethiopia Yirgacheffe Pour‑over', price: '₹565', popular: true }
      ],
badge: 'oat / almond milk +₹65'
    },
    specials: {
      title: 'House Specials',
      icon: 'star',
priceRange: 'from ₹540',
      items: [
{ name: 'Honey Lavender Latte', price: '₹570', popular: true },
{ name: 'Golden Milk Turmeric Tea', price: '₹540' },
{ name: 'Earl Grey Cream (iced)', price: '₹515' },
{ name: 'Espresso Tonic & Yuzu', price: '₹600' },
{ name: 'Matcha Cloud (with oat foam)', price: '₹620', popular: true },
{ name: 'Affogato (vanilla bean gelato)', price: '₹705' }
      ],
      badge: 'seasonal'
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const categories = [
    { id: 'all', label: 'All Items', icon: 'border-all' },
    { id: 'teas', label: 'Teas', icon: 'leaf' },
    { id: 'coffee', label: 'Coffee', icon: 'mug-saucer' },
    { id: 'specials', label: 'Specials', icon: 'star' }
  ];

  return (
    <section id="menu" className="menu-section" ref={ref}>
      <motion.div 
        className="menu-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.div className="menu-header">
          <motion.div 
            className="section-title-wrapper"
            whileHover={{ scale: 1.02 }}
          >
            <i className="fas fa-mug-hot section-icon"></i>
            <h2 className="section-title">
              <span className="gradient-text">Tea & Coffee</span> · Menu
            </h2>
          </motion.div>
          <div className="title-decoration">
            <span className="line"></span>
            <i className="fas fa-seedling"></i>
            <span className="line"></span>
          </div>
Freshly curated selection — all prices in INR
        </motion.div>

        <motion.div className="menu-categories">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <i className={`fas fa-${category.icon}`}></i>
              <span>{category.label}</span>
              {activeCategory === category.id && (
                <motion.div 
                  className="active-indicator"
                  layoutId="activeCategory"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        <motion.div 
          className="menu-grid"
          layout
        >
          {(activeCategory === 'all' || activeCategory === 'teas') && (
            <MenuCard data={menuData.teas} index={0} />
          )}
          {(activeCategory === 'all' || activeCategory === 'coffee') && (
            <MenuCard data={menuData.coffee} index={1} />
          )}
          {(activeCategory === 'all' || activeCategory === 'specials') && (
            <MenuCard data={menuData.specials} index={2} />
          )}
        </motion.div>

        <motion.div 
          className="menu-footer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="retail-info">
            <i className="fas fa-tag"></i>
            <span>Whole leaf tins & beans available for retail</span>
          </div>
          <motion.button 
            className="order-btn"
            whileHover={{ scale: 1.05, boxShadow: '0 15px 35px rgba(31, 62, 44, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/order')}
          >
            <i className="fas fa-shopping-bag"></i>
            Order Online
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Menu;