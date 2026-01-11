import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Get the current scroll position
    const startScrollPosition = window.pageYOffset;
    
    // If we're already at the top, no need to animate
    if (startScrollPosition === 0) return;
    
    // Function to perform smooth scrolling animation
    const smoothScrollToTop = () => {
      const duration = 800; // Animation duration in milliseconds
      const startTime = performance.now();
      
      const animateScroll = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        
        // Easing function for smooth deceleration (easeOutCubic)
        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
        
        if (elapsedTime < duration) {
          // Calculate how far to scroll with easing
          const progress = easeOutCubic(elapsedTime / duration);
          const currentPosition = startScrollPosition - (startScrollPosition * progress);
          
          window.scrollTo(0, currentPosition);
          requestAnimationFrame(animateScroll);
        } else {
          // Ensure we end exactly at the top
          window.scrollTo(0, 0);
        }
      };
      
      requestAnimationFrame(animateScroll);
    };
    
    // Start the animation
    smoothScrollToTop();
  }, [pathname]);

  return null;
}

export default ScrollToTop;
