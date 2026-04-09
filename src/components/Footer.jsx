import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  const socialLinks = [
    { icon: 'instagram', url: '#', color: '#E4405F' },
    { icon: 'twitter', url: '#', color: '#1DA1F2' },
    { icon: 'facebook', url: '#', color: '#1877F2' },
    { icon: 'pinterest', url: '#', color: '#BD081C' }
  ];

  const quickLinks = ['About Us', 'Menu', 'Locations', 'Contact', 'Careers', 'Blog'];

  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <motion.div 
            className="footer-brand"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="footer-logo">
              <i className="fas fa-leaf"></i>
              <span className="gradient-text">SereniTea</span>
            </div>
            <p className="footer-tagline">Where every leaf tells a story</p>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  className="social-link"
                  whileHover={{ 
                    scale: 1.2, 
                    backgroundColor: social.color,
                    color: 'white'
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <i className={`fab fa-${social.icon}`}></i>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="footer-links"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 10, color: '#a75929' }}
                >
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`}>{link}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            className="footer-contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4>Contact Us</h4>
            <ul>
              <li>
                <i className="fas fa-phone-alt"></i>
                <span>+1 (212) 555‑8327</span>
              </li>
              <li>
                <i className="fas fa-envelope"></i>
                <span>hello@serenitea.space</span>
              </li>
              <li>
                <i className="fas fa-map-marker-alt"></i>
                <span>27 Tea Garden Lane, Brewville</span>
              </li>
              <li>
                <i className="fas fa-clock"></i>
                <span>Mon-Fri: 8am-8pm | Sat-Sun: 9am-9pm</span>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            className="footer-newsletter"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4>Brewsletter</h4>
            <p>Subscribe for exclusive offers and tea wisdom</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <motion.button 
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-paper-plane"></i>
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="footer-decoration">
            <span className="line"></span>
            <i className="fas fa-mug-hot"></i>
            <span className="line"></span>
          </div>
          
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <span>•</span>
            <a href="#">Terms of Service</a>
            <span>•</span>
            <a href="#">Cookie Policy</a>
          </div>
        </motion.div>
      </div>

      <div className="footer-background-pattern"></div>
    </footer>
  );
};

export default Footer;