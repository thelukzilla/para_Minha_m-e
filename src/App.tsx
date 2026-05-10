/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { slides } from "./phrases";
import { Heart, ArrowRight } from "lucide-react";

export default function App() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    if (index < slides.length - 1) {
      setIndex(index + 1);
    }
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  const isLast = index === slides.length - 1;

  return (
    <motion.div
      className="w-screen h-screen flex flex-col items-center justify-center p-6 md:p-12 cursor-pointer relative font-serif select-none"
      animate={{ backgroundColor: slides[index].bg }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      onClick={nextSlide}
    >
      {/* Navigation Helper (Back) */}
      {index > 0 && (
        <button
          onClick={prevSlide}
          className="absolute top-6 left-6 md:top-10 md:left-10 text-gray-400 hover:text-gray-600 transition-colors text-sm font-sans tracking-wide uppercase px-4 py-2"
        >
          Voltar
        </button>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-3xl w-full text-center relative pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="flex flex-col items-center gap-8"
          >
            <p className="text-2xl md:text-4xl lg:text-5xl text-gray-800 leading-relaxed md:leading-relaxed font-medium">
              "{slides[index].text}"
            </p>
            {isLast && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: "spring", stiffness: 100 }}
              >
                <Heart className="w-12 h-12 text-rose-500 fill-rose-500" />
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Helper */}
      {!isLast && (
        <motion.div
          className="absolute bottom-12 left-0 right-0 flex justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className="bg-white/60 backdrop-blur-md text-gray-800 px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-xl font-sans font-medium shadow-md flex items-center gap-3 animate-bounce border border-white/40">
            <span>Toque na tela para continuar</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
