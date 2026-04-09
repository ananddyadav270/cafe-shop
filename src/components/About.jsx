import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  const shopDetails = [
    { icon: 'map-pin', text: '27 Tea Garden Lane, Brewville' },
    { icon: 'clock', text: 'Mon–Fri: 8am – 8pm | Sat–Sun: 9am – 9pm' },
    { icon: 'phone-alt', text: '+1 (212) 555‑TEAS' },
    { icon: 'envelope', text: 'hello@serenitea.space' },
    { icon: 'wifi', text: 'Free ultra‑fast Wi‑Fi • Co‑working friendly' }
  ];

  return (
    <section id="about" className="about-section" ref={ref}>
      <motion.div 
        className="about-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.div className="about-header" variants={itemVariants}>
          <motion.div 
            className="section-title-wrapper"
            whileHover={{ scale: 1.02 }}
          >
            <i className="fas fa-mountain section-icon"></i>
            <h2 className="section-title">
              <span className="gradient-text">Our</span> Tea House
            </h2>
          </motion.div>
          <div className="title-decoration">
            <span className="line"></span>
            <i className="fas fa-leaf"></i>
            <span className="line"></span>
          </div>
        </motion.div>

        <div className="about-content">
          <motion.div className="about-text" variants={itemVariants}>
            <motion.div 
              className="about-story-card glass"
              whileHover={{ boxShadow: '0 25px 50px -15px rgba(31, 62, 44, 0.2)' }}
            >
              <h3>
                <i className="fas fa-book-open"></i>
                Our Story
              </h3>
              <p>
                <strong className="highlight">SereniTea</strong> was born from a passion for mindful moments. 
                Nestled between the digital and the natural, our shop is a space where 3D artistry 
                meets the warmth of a real tea room. We source directly from family estates in 
                Darjeeling, Yunnan, and the highlands of Ethiopia.
              </p>
              <p>
                Every cup is brewed with precision — whether you crave the floral notes of a 
                first‑flush oolong or the deep, chocolatey body of our signature espresso blend. 
                Relax in our immersive environment while you sip.
              </p>
              
              <motion.div 
                className="about-badges"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {['100% Organic', 'Fair Trade', 'Sustainable', 'Artisanal'].map((badge, i) => (
                  <motion.span 
                    key={i}
                    className="about-badge"
                    whileHover={{ scale: 1.1, backgroundColor: '#a75929', color: 'white' }}
                  >
                    {badge}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div className="about-details" variants={itemVariants}>
            <motion.div 
              className="shop-info-card glass"
              whileHover={{ boxShadow: '0 25px 50px -15px rgba(167, 89, 41, 0.2)' }}
            >
              <div className="shop-header">
                <i className="fas fa-store"></i>
                <h3>Shop Details</h3>
              </div>
              
              <div className="shop-details-list">
                {shopDetails.map((detail, index) => (
                  <motion.div 
                    key={index}
                    className="shop-detail-item"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ 
                      x: 10,
                      backgroundColor: 'rgba(167, 89, 41, 0.05)'
                    }}
                  >
                    <div className="detail-icon-wrapper">
                      <i className={`fas fa-${detail.icon}`}></i>
                    </div>
                    <span>{detail.text}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                className="shop-highlights"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="highlight-item">
                  <i className="fas fa-leaf"></i>
                  <div>
                    <strong>100% Organic Teas</strong>
                    <span>Certified by USDA Organic</span>
                  </div>
                </div>
                <div className="highlight-item">
                  <i className="fas fa-mug-saucer"></i>
                  <div>
                    <strong>Direct Trade Coffee</strong>
                    <span>Ethically sourced beans</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="about-quote"
          variants={itemVariants}
          animate={{ 
            opacity: [0.7, 1, 0.7],
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <i className="fas fa-quote-left"></i>
          <p>Tea is the magic key to the vault where my brain is kept.</p>
          <span className="quote-author">— Frances Hardinge</span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;