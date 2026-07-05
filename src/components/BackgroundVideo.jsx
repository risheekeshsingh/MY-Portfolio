import React, { useEffect, useRef } from 'react';
import lottie from 'lottie-web';
import animationData from '../assets/background2.json';
import fallbackImage from '../assets/background-fallback.webp';

const BackgroundVideo = () => {
  const container = useRef(null);

  useEffect(() => {
    let anim;
    if (container.current) {
      anim = lottie.loadAnimation({
        container: container.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        animationData: animationData,
        rendererSettings: {
          preserveAspectRatio: 'xMidYMid slice'
        }
      });
    }
    return () => {
      if (anim) anim.destroy();
    };
  }, []);

  return (
    <div className="video-background-container">
      {/* Lottie animation for desktop/tablet */}
      <div 
        ref={container} 
        className="video-background" 
        style={{ position: 'absolute', width: '100vw', height: '100vh', top: 0, left: 0 }}
      />

      {/* Mobile-only fallback image */}
      <div className="mobile-fallback" style={{ backgroundImage: `url(${fallbackImage})` }}></div>

      {/* Dark overlay for readability */}
      <div className="video-overlay"></div>
    </div>
  );
};

export default BackgroundVideo;
