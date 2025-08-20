import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Search, FileText, Phone } from 'lucide-react';

const NotFound = () => {
  const pageVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-secondary-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={pageVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* 404 Number */}
          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="text-9xl font-bold text-primary-600 mb-4">404</h1>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Page Not Found
            </h2>
            <p className="text-xl text-secondary-600 mb-8 max-w-2xl mx-auto">
              The page you're looking for doesn't exist or has been moved. 
              Let us help you find what you need.
            </p>
          </motion.div>

          {/* Quick Actions */}
          <motion.div variants={itemVariants} className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <Link
                to="/"
                className="group p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-primary-300"
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors duration-300">
                    <Home className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-secondary-900">Go Home</h3>
                  <p className="text-sm text-secondary-600 text-center">
                    Return to the homepage
                  </p>
                </div>
              </Link>

              <Link
                to="/blog"
                className="group p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-primary-300"
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors duration-300">
                    <FileText className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-secondary-900">Browse Blog</h3>
                  <p className="text-sm text-secondary-600 text-center">
                    Read our latest articles
                  </p>
                </div>
              </Link>

              <Link
                to="/contact"
                className="group p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-primary-300"
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors duration-300">
                    <Phone className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-secondary-900">Contact Us</h3>
                  <p className="text-sm text-secondary-600 text-center">
                    Get in touch for help
                  </p>
                </div>
              </Link>
            </div>
          </motion.div>

          {/* Popular Pages */}
          <motion.div variants={itemVariants} className="mb-8">
            <h3 className="text-xl font-semibold text-secondary-900 mb-6">
              Popular Pages
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/corporate"
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                CAC Registration
              </Link>
              <Link
                to="/license"
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                License Services
              </Link>
              <Link
                to="/compliance"
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                Compliance
              </Link>
              <Link
                to="/services"
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                Our Services
              </Link>
              <Link
                to="/faqs"
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
              >
                FAQs
              </Link>
            </div>
          </motion.div>

          {/* Back Button */}
          <motion.div variants={itemVariants}>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center px-6 py-3 bg-secondary-900 text-white rounded-lg hover:bg-secondary-800 transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
