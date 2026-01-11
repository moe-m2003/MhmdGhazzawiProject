import React from 'react';
import Lottie from 'lottie-react';
import loadingAnimation from '../assets/animations/Loading-Animation.json';

function LoadingAnimation({ style = {} }) {
  return (
    <div className="flex justify-center items-center" style={style}>
      <Lottie 
        animationData={loadingAnimation} 
        loop={true}
        style={{ width: 200, height: 200 }}
      />
    </div>
  );
}

export default LoadingAnimation;
