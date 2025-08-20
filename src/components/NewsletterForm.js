import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm, ValidationError } from '@formspree/react';
import { Mail, Send, CheckCircle } from 'lucide-react';

const NewsletterForm = ({ 
  formId, 
  title = "Stay Updated",
  description = "Get the latest corporate insights and regulatory updates delivered to your inbox.",
  placeholder = "Enter your email",
  submitText = "Subscribe",
  className = "",
  variant = "default" // "default" or "minimal"
}) => {
  const [state, handleSubmit] = useForm(formId || 'test');
  const [email, setEmail] = useState('');
  
  // Safety check for state initialization
  if (!state) {
    return (
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 bg-gray-50 border border-gray-200 rounded-lg p-4">
          <div className="w-5 h-5 border-2 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-900">Loading...</h3>
            <p className="text-gray-600 text-sm">
              Please wait while we load the newsletter form.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (state.succeeded) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`text-center ${className}`}
      >
        <div className="flex items-center justify-center space-x-3 bg-green-50 border border-green-200 rounded-lg p-4">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <div className="text-left">
            <h3 className="font-semibold text-green-900">Successfully Subscribed!</h3>
            <p className="text-green-700 text-sm">
              You'll receive our latest updates in your inbox.
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  if (variant === "minimal") {
    return (
      <form onSubmit={handleSubmit} className={`flex flex-col sm:flex-row gap-3 ${className}`}>
        <div className="flex-1">
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-colors duration-200"
            required
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} />
        </div>
        <motion.button
          type="submit"
          disabled={state.submitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-black hover:bg-gray-800 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state.submitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Subscribing...</span>
            </>
          ) : (
            <>
              <Mail className="w-4 h-4" />
              <span>{submitText}</span>
            </>
          )}
        </motion.button>
      </form>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-xl shadow-lg p-8 border border-gray-200 ${className}`}
    >
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent transition-colors duration-200"
            required
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} />
        </div>

        <motion.button
          type="submit"
          disabled={state.submitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-black hover:bg-gray-800 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state.submitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Subscribing...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>{submitText}</span>
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default NewsletterForm;
