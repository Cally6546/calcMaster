import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface SplashScreenProps {
  onAnimationComplete: () => void;
  duration?: number;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onAnimationComplete,
  duration = 2500
}) => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    // Generate particles
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 1.5
    }));
    setParticles(newParticles);

    const timer = setTimeout(() => {
      onAnimationComplete();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onAnimationComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#1f1f1f' }}
    >
      {/* Particle Effects */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{
            scale: 0,
            opacity: 0,
            x: `${particle.x}%`,
            y: `${particle.y}%`
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1.5,
            delay: particle.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 2
          }}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,107,44,0.8) 0%, rgba(255,65,108,0) 70%)',
            left: `${particle.x}%`,
            top: `${particle.y}%`
          }}
        />
      ))}

      {/* Glow Effect */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute w-48 h-48 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,107,44,0.8) 0%, rgba(255,65,108,0.4) 50%, transparent 70%)'
        }}
      />

      {/* Main Logo Animation */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          duration: 0.8
        }}
        className="relative z-10"
      >
        <motion.div
          animate={{
            scale: [1, 1.05, 0.98],
            opacity: [1, 0.95, 1]
          }}
          transition={{
            duration: 1.5,
            times: [0, 0.5, 1],
            repeat: 1,
            ease: "easeInOut"
          }}
        >
          <svg
            width="120"
            height="120"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="splashGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF6B2C"/>
                <stop offset="50%" stopColor="#FF416C"/>
                <stop offset="100%" stopColor="#FF4B2B"/>
              </linearGradient>

              <filter id="splashGlow">
                <feGaussianBlur in="SourceAlpha" stdDeviation="4"/>
                <feMerge>
                  <feMergeNode in="offsetblur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Logo Background */}
            <rect x="10" y="10" width="80" height="80" rx="20" fill="url(#splashGradient)" filter="url(#splashGlow)"/>

            {/* Display */}
            <rect x="22" y="22" width="56" height="20" rx="6" fill="white" fillOpacity="0.95"/>

            {/* Buttons Grid */}
            <g>
              <rect x="26" y="46" width="10" height="10" rx="3" fill="white" fillOpacity="0.9"/>
              <rect x="38" y="46" width="10" height="10" rx="3" fill="white" fillOpacity="0.9"/>
              <rect x="50" y="46" width="10" height="10" rx="3" fill="white" fillOpacity="0.9"/>

              <rect x="26" y="58" width="10" height="10" rx="3" fill="white" fillOpacity="0.9"/>
              <rect x="38" y="58" width="10" height="10" rx="3" fill="white" fillOpacity="0.9"/>
              <rect x="50" y="58" width="10" height="10" rx="3" fill="white" fillOpacity="0.9"/>

              <rect x="26" y="70" width="10" height="10" rx="3" fill="white" fillOpacity="0.9"/>
              <rect x="38" y="70" width="10" height="10" rx="3" fill="white" fillOpacity="0.9"/>
              <rect x="50" y="70" width="10" height="10" rx="3" fill="white" fillOpacity="0.9"/>
            </g>

            {/* ^ Symbol */}
            <path d="M70 40 L76 48 L82 40" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
            <text x="70" y="39" fill="white" fontSize="16" fontWeight="bold" fontFamily="monospace">^</text>
          </svg>
        </motion.div>
      </motion.div>

      {/* Text Animation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="absolute bottom-20 left-0 right-0 text-center"
      >
        <motion.h1
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-2xl font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-orange-500 bg-clip-text text-transparent bg-[length:200%_auto]"
          style={{ backgroundSize: '200% auto' }}
        >
          CalcMaster
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.8 }}
          className="text-xs text-gray-400 mt-2"
        >
          Powered by Advanced Mathematics
        </motion.p>
      </motion.div>
    </motion.div>
  );
};
