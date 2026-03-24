// App.tsx - Main App with Splash Screen
import React, { useState } from 'react';
import { SplashScreen } from './SplashScreen';
import Calculator from './Calculator';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  return (
    <>
      {showSplash && <SplashScreen onAnimationComplete={handleSplashComplete} />}
      {!showSplash && <Calculator />}
    </>
  );
};

export default App;
