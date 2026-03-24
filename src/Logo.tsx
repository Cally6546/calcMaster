// Logo.tsx - Reusable Logo Component for Web/React Native
import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  size?: number;
  className?: string;
  animated?: boolean;
  variant?: 'full' | 'icon' | 'horizontal';
}

export const CalcMasterLogo: React.FC<LogoProps> = ({
  size = 64,
  className = "",
  animated = false,
  variant = 'full'
}) => {
  const logoSVG = (
    <svg
      width={variant === 'horizontal' ? size * 2 : size}
      height={variant === 'horizontal' ? size * 0.6 : size}
      viewBox={variant === 'horizontal' ? "0 0 200 60" : "0 0 100 100"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Gradient Definitions */}
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF6B2C"/>
          <stop offset="50%" stopColor="#FF416C"/>
          <stop offset="100%" stopColor="#FF4B2B"/>
        </linearGradient>

        <linearGradient id="logoGradientLight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF8C42"/>
          <stop offset="100%" stopColor="#FF6B6B"/>
        </linearGradient>

        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
          <feMerge>
            <feMergeNode in="offsetblur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.3"/>
        </filter>
      </defs>

      {/* Background Rounded Square */}
      <rect
        x={variant === 'horizontal' ? "0" : "10"}
        y={variant === 'horizontal' ? "5" : "10"}
        width={variant === 'horizontal' ? "60" : "80"}
        height={variant === 'horizontal' ? "50" : "80"}
        rx="16"
        fill="url(#logoGradient)"
        filter="url(#shadow)"
      />

      {/* Calculator Display */}
      <rect
        x={variant === 'horizontal' ? "12" : "22"}
        y={variant === 'horizontal' ? "12" : "22"}
        width={variant === 'horizontal' ? "36" : "56"}
        height={variant === 'horizontal' ? "12" : "20"}
        rx="4"
        fill="white"
        fillOpacity="0.95"
      />

      {/* Calculator Buttons Grid */}
      <g>
        {/* Row 1 */}
        <rect x={variant === 'horizontal' ? "14" : "26"} y={variant === 'horizontal' ? "26" : "46"} width="8" height="8" rx="2" fill="white" fillOpacity="0.9"/>
        <rect x={variant === 'horizontal' ? "24" : "38"} y={variant === 'horizontal' ? "26" : "46"} width="8" height="8" rx="2" fill="white" fillOpacity="0.9"/>
        <rect x={variant === 'horizontal' ? "34" : "50"} y={variant === 'horizontal' ? "26" : "46"} width="8" height="8" rx="2" fill="white" fillOpacity="0.9"/>

        {/* Row 2 */}
        <rect x={variant === 'horizontal' ? "14" : "26"} y={variant === 'horizontal' ? "36" : "58"} width="8" height="8" rx="2" fill="white" fillOpacity="0.9"/>
        <rect x={variant === 'horizontal' ? "24" : "38"} y={variant === 'horizontal' ? "36" : "58"} width="8" height="8" rx="2" fill="white" fillOpacity="0.9"/>
        <rect x={variant === 'horizontal' ? "34" : "50"} y={variant === 'horizontal' ? "36" : "58"} width="8" height="8" rx="2" fill="white" fillOpacity="0.9"/>

        {/* Row 3 */}
        <rect x={variant === 'horizontal' ? "14" : "26"} y={variant === 'horizontal' ? "46" : "70"} width="8" height="8" rx="2" fill="white" fillOpacity="0.9"/>
        <rect x={variant === 'horizontal' ? "24" : "38"} y={variant === 'horizontal' ? "46" : "70"} width="8" height="8" rx="2" fill="white" fillOpacity="0.9"/>
        <rect x={variant === 'horizontal' ? "34" : "50"} y={variant === 'horizontal' ? "46" : "70"} width="8" height="8" rx="2" fill="white" fillOpacity="0.9"/>
      </g>

      {/* ^ Symbol Integration */}
      <path
        d={variant === 'horizontal' ? "M48 32 L52 38 L56 32" : "M70 40 L76 48 L82 40"}
        stroke="white"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x={variant === 'horizontal' ? "48" : "70"}
        y={variant === 'horizontal' ? "31" : "39"}
        fill="white"
        fontSize={variant === 'horizontal' ? "10" : "14"}
        fontWeight="bold"
        fontFamily="monospace"
      >
        ^
      </text>

      {/* Text for horizontal variant */}
      {variant === 'horizontal' && (
        <text x="72" y="35" fill="url(#logoGradientLight)" fontSize="20" fontWeight="bold" fontFamily="system-ui">
          CalcMaster
        </text>
      )}
    </svg>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        {logoSVG}
      </motion.div>
    );
  }

  return logoSVG;
};
