import React from 'react';
import { motion } from 'framer-motion';
import './MenuCard.css';

const MenuCard = ({ data, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -10 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20,
        delay: index * 0.1
      }
    }
  };

  return (
    <motion.div 
      className="menu-card glass"
      variants={cardVariants}
      whileHover={{ 
        y: -10,
        boxShadow: '0 30px 60px -15px rgba(31, 62, 44, 0.25)',
        transition: { type: 'spring', stiffness: 300 }
      }}
    >
      <motion.div 
        className="card-icon-wrapper"
        animate={{ 
          rotate: [0, 5, -5, 0],
        }}
        transition={{ 
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <i className={`fas fa-${data.icon}`}></i>
        <div className="icon-glow"></div>
      </motion.div>

      <div className="card-header">
        <h3 className="gradient-text">{data.title}</h3>
        <div className="price-range">
          <span className="price-value">{data.priceRange}</span>
        </div>
      </div>

      <ul className="menu-items">
        {data.items.map((item, idx) => (
          <motion.li 
            key={idx}
            className="menu-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + idx * 0.05 }}
            whileHover={{ 
              x: 10,
              backgroundColor: 'rgba(167, 89, 41, 0.05)',
              paddingLeft: '15px'
            }}
          >
            <span className="item-name">
              {item.name}
              {item.popular && (
                <motion.span 
                  className="popular-badge"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <i className="fas fa-fire"></i>
                  Popular
                </motion.span>
              )}
            </span>
            <span className="item-price gradient-text">{item.price}</span>
          </motion.li>
        ))}
      </ul>

      <motion.div 
        className="card-badge"
        whileHover={{ scale: 1.05 }}
      >
        <i className="fas fa-tag"></i>
        <span>{data.badge}</span>
      </motion.div>

      <motion.div 
        className="card-decoration"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      />
    </motion.div>
  );
};

export default MenuCard;