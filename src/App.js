import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Footer from './components/Footer';
import OrderPage from './components/OrderPage';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

const ThreeScene = lazy(() => import('./components/ThreeScene'));

function HomePage() {
  return (
    <>
      <Suspense fallback={
        <div className="loading-screen">
          <div className="tea-cup-loader">
            <i className="fas fa-mug-hot fa-spin"></i>
            <p>Brewing experience...</p>
          </div>
        </div>
      }>
        <ThreeScene />
      </Suspense>
      <div className="content-overlay">
        <Navbar />
        <AnimatePresence mode="wait">
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Hero />
            <About />
            <Menu />
            <Footer />
          </motion.main>
        </AnimatePresence>
      </div>
    </>
  );
}

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
