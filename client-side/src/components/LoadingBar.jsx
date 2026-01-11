import React from 'react';

const LoadingBar = () => (
  <div className="w-full h-1 bg-gray-200 rounded overflow-hidden mb-4">
    <div className="loading-bar-progress h-full bg-blue-600 animate-loading-bar" style={{ width: '100%' }} />
    <style>{`
      @keyframes loading-bar {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      .animate-loading-bar {
        animation: loading-bar 1.2s linear infinite;
      }
    `}</style>
  </div>
);

export default LoadingBar;
