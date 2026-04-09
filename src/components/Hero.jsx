import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20
      }
    }
  };

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <section id="home" className="hero-section" ref={ref}>
      <motion.div 
        className="hero-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.div 
          className="hero-card glass"
          variants={itemVariants}
          whileHover={{ boxShadow: '0 30px 60px -20px rgba(31, 62, 44, 0.25)' }}
        >
          <motion.div 
            className="hero-badge"
            animate={floatingAnimation}
          >
            <i className="fas fa-crown"></i>
            <span>Artisanal • Premium</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants}>
            Where every <br />
            <span className="hero-accent">
              <span className="gradient-text">leaf</span>
              <motion.span 
                className="leaf-emoji"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                🍃
              </motion.span>
            </span>
            <br />tells a story
          </motion.h1>
          
          <motion.p variants={itemVariants}>
            Artisanal teas & single‑origin coffee, <br />
            served in a serene 3D sanctuary.
          </motion.p>
          
          <motion.div 
            className="hero-cta-group"
            variants={itemVariants}
          >
            <motion.button 
              className="cta-button primary"
              whileHover={{ scale: 1.05, boxShadow: '0 15px 35px rgba(31, 62, 44, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}
            >
              <span>Explore Menu</span>
              <i className="fas fa-arrow-right"></i>
            </motion.button>
            
            <motion.button 
              className="cta-button secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
            >
              <i className="fas fa-play"></i>
              <span>Watch Story</span>
            </motion.button>
          </motion.div>
          
          <motion.div 
            className="hero-stats"
            variants={itemVariants}
          >
            {[
              { number: '50+', label: 'Tea Varieties' },
              { number: '4.9', label: 'Rating', icon: '⭐' },
              { number: '10k+', label: 'Happy Sips' }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-item"
                whileHover={{ scale: 1.1 }}
              >
                <span className="stat-number gradient-text">
                  {stat.icon && <span className="stat-icon">{stat.icon}</span>}
                  {stat.number}
                </span>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-floating-elements"
          variants={itemVariants}
        >
          <motion.div 
            className="floating-tea-cup"
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <i className="fas fa-mug-hot"></i>
            <div className="steam">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="hero-scroll-indicator">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="scroll-text">Scroll to explore</span>
          <i className="fas fa-chevron-down"></i>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;