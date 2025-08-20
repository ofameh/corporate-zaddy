import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppWidget from './components/WhatsAppWidget';
import Home from './pages/Home';
import Corporate from './pages/Corporate';
import Compliance from './pages/Compliance';
import License from './pages/License';
import Services from './pages/Services';
import Contact from './pages/Contact';
import FAQs from './pages/FAQs';
import Team from './pages/Team';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <div className="App min-h-screen bg-gradient-to-br from-secondary-50 to-white">
        <ScrollToTop />
        <Navbar />
        <AnimatePresence mode="wait">
                          <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/corporate" element={<Corporate />} />
                  <Route path="/compliance" element={<Compliance />} />
                  <Route path="/license" element={<License />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/faqs" element={<FAQs />} />
                  <Route path="/team" element={<Team />} />
                  <Route path="/blog" element={<Blog />} />

                  <Route path="/blog/:id" element={<BlogPost />} />
                   <Route path="*" element={<NotFound />} />
                </Routes>
        </AnimatePresence>
        <Footer />
        <WhatsAppWidget />
      </div>
    </Router>
  );
}

export default App;
