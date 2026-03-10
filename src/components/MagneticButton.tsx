"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, MouseEvent, ReactNode } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function MagneticButton({ children, className = "", onClick }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth out the movement
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Calculate distance from center of element
    const centerPointX = left + width / 2;
    const centerPointY = top + height / 2;
    
    // Max movement threshold based on element size
    const moveFactorX = (clientX - centerPointX) * 0.4; // 40% magnetic pull
    const moveFactorY = (clientY - centerPointY) * 0.4;
    
    x.set(moveFactorX);
    y.set(moveFactorY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        x: mouseXSpring,
        y: mouseYSpring,
      }}
      whileTap={{ scale: 0.95 }}
      className={`relative ${className}`}
    >
      {/* Background glow that pulses slightly */}
      <motion.div 
        className="absolute inset-0 rounded-full bg-red-500/20 blur-xl z-0"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
      />
      {/* Button content */}
      <span className="relative z-10 w-full h-full flex items-center justify-center">
        {children}
      </span>
    </motion.button>
  );
}
