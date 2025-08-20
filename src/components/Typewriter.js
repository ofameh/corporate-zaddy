import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Typewriter = ({ words, className = "", delay = 2000, deleteSpeed = 100, typeSpeed = 100 }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWordIndex];
    const shouldDelete = isDeleting;
    const shouldType = !isDeleting;

    if (shouldType) {
      if (currentText === word) {
        // Word is complete, start deleting after a delay
        setTimeout(() => setIsDeleting(true), delay);
        return;
      }
      
      const timeout = setTimeout(() => {
        setCurrentText(word.slice(0, currentText.length + 1));
      }, typeSpeed);

      return () => clearTimeout(timeout);
    }

    if (shouldDelete) {
      if (currentText === '') {
        // Word is deleted, move to next word
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        return;
      }

      const timeout = setTimeout(() => {
        setCurrentText(word.slice(0, currentText.length - 1));
      }, deleteSpeed);

      return () => clearTimeout(timeout);
    }
  }, [currentText, isDeleting, currentWordIndex, words, delay, deleteSpeed, typeSpeed]);

  return (
    <div className={`inline-block ${className}`}>
      <span>
        {currentText}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block w-0.5 h-full bg-current ml-1"
          style={{ animationDelay: '0.5s' }}
        />
      </span>
    </div>
  );
};

export default Typewriter;
