import React, { useEffect, useState } from 'react';

const faces = [
  `    ████████████    
  ██            ██  
██    ██    ██    ██
██  ████    ████  ██
██                ██
██    ████████    ██
██  ██        ██  ██
██████        ██████
  ████████████████  
    ████████████    `,
  
  `    ████████████    
  ██            ██  
██    ██    ██    ██
██  ████    ████  ██
██                ██
██    ██████████  ██
██  ██        ██  ██
██████        ██████
  ████████████████  
    ████████████    `,
  
  `    ████████████    
  ██            ██  
██    ██    ██    ██
██  ████    ████  ██
██                ██
██  ██████████    ██
██  ██        ██  ██
██████        ██████
  ████████████████  
    ████████████    `
];

export const ASCIIFace: React.FC = () => {
  const [currentFace, setCurrentFace] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const faceInterval = setInterval(() => {
      setCurrentFace((prev) => (prev + 1) % faces.length);
    }, 3000);

    const flickerInterval = setInterval(() => {
      setIsVisible(prev => !prev);
      setTimeout(() => setIsVisible(true), 100);
    }, 5000 + Math.random() * 3000);

    return () => {
      clearInterval(faceInterval);
      clearInterval(flickerInterval);
    };
  }, []);

  return (
    <div className="relative">
      <div className={`transition-opacity duration-100 ${isVisible ? 'opacity-100' : 'opacity-30'}`}>
        <pre 
          className="text-white text-xs leading-none font-mono select-none animate-pulse"
          style={{
            textShadow: '0 0 10px rgba(147, 51, 234, 0.5), 0 0 20px rgba(236, 72, 153, 0.3), 0 0 30px rgba(59, 130, 246, 0.2)',
            filter: 'drop-shadow(0 0 8px rgba(147, 51, 234, 0.4))'
          }}
        >
          {faces[currentFace]}
        </pre>
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-blue-600/20 rounded-lg blur-xl animate-pulse"></div>
    </div>
  );
};