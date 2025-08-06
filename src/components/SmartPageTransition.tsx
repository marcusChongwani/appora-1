import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { ReactNode, useEffect, useState } from "react";

interface SmartPageTransitionProps {
  children: ReactNode;
}

// Simple app-like transitions
const transitionStyles = {
  default: {
    initial: { opacity: 0 },
    in: { opacity: 1 },
    out: { opacity: 0 },
    transition: { duration: 0.15, ease: "easeInOut" as const }
  }
};

export const SmartPageTransition = ({ children }: SmartPageTransitionProps) => {
  const location = useLocation();
  const currentStyle = transitionStyles.default;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={currentStyle.initial}
        animate={currentStyle.in}
        exit={currentStyle.out}
        transition={currentStyle.transition}
        className="w-full page-transition"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}; 