
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Enhancing pixels...",
  "Applying AI magic...",
  "Sharpening details...",
  "Optimizing colors...",
  "Almost there...",
  "Rendering final image..."
];

const Loader: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 2500);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center z-50 backdrop-blur-sm">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-brand-secondary"></div>
      <p className="mt-4 text-lg text-white font-semibold transition-opacity duration-500">
        {loadingMessages[messageIndex]}
      </p>
    </div>
  );
};

export default Loader;
