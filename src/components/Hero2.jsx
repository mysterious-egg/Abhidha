import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Hero images from assets folder
  const heroImages = [
    '/assets/images/1.png',
    '/assets/images/2.png',
    '/assets/images/3.png',
    '/assets/images/4.png',
  ];

  // Micro-parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    // Auto-advance images every 5 seconds
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion, heroImages.length]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Calculate parallax offset (subtle movement)
    const xOffset = (clientX - innerWidth / 2) / 50;
    const yOffset = (clientY - innerHeight / 2) / 50;
    
    mouseX.set(xOffset);
    mouseY.set(yOffset);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }
    if (isRightSwipe) {
      setCurrentImage((prev) => (prev - 1 + heroImages.length) % heroImages.length);
    }
  };

  return (
    <section
      className="relative w-full h-screen overflow-hidden"
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Image Container with Parallax */}
      <motion.div
        className="absolute inset-0"
        style={{
          x: prefersReducedMotion ? 0 : x,
          y: prefersReducedMotion ? 0 : y,
        }}
      >
        {/* Background Images with Crossfade */}
        {heroImages.map((image, index) => (
          <motion.div
            key={index}
            className="absolute inset-0 w-full h-full"
            initial={{ opacity: 0 }}
            animate={{
              opacity: currentImage === index ? 1 : 0,
            }}
            transition={{
              duration: prefersReducedMotion ? 0 : 1,
              ease: 'easeInOut',
            }}
          >
            {/* LQIP Placeholder - in production, use actual blurred low-quality placeholders */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800" />
            
            {/* High Quality Image */}
            <img
              src={image}
              alt={`Portfolio ${index + 1}`}
              className="w-full h-full object-cover object-center scale-110"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            
            {/* Dark overlay for text legibility */}
            <div className="absolute inset-0 bg-black/40" />
            
            {/* Subtle grain overlay for cinematic feel */}
            <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]" />
          </motion.div>
        ))}
      </motion.div>

      {/* Hero Content - Centered */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pt-16 sm:pt-0">
        <div className="text-center px-4 sm:px-6 max-w-full">
          <motion.h1
            className="font-display text-xl sm:text-2xl md:text-4xl lg:text-5xl text-white font-bold mb-2 sm:mb-3 tracking-[0.01em]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.5,
              duration: prefersReducedMotion ? 0 : 0.8,
              ease: 'easeOut',
            }}
          >
            ABHIDHA SHARMA
          </motion.h1>
          
          <motion.p
            className="text-white/90 text-[10px] sm:text-xs md:text-sm lg:text-base font-light tracking-[0.35em] sm:tracking-[0.45em] uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.8,
              duration: prefersReducedMotion ? 0 : 0.8,
              ease: 'easeOut',
            }}
          >
            Photography
          </motion.p>
        </div>

        {/* Image indicators - positioned near bottom */}
        <motion.div
          className="flex gap-1.5 sm:gap-2 justify-center absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 1.2,
              duration: prefersReducedMotion ? 0 : 0.6,
            }}
          >
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className="group"
                aria-label={`View image ${index + 1}`}
              >
                <motion.div
                  className="h-px bg-white/40 group-hover:bg-white/80 transition-colors"
                  animate={{
                    width: currentImage === index ? 32 : 16,
                    opacity: currentImage === index ? 1 : 0.4,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </button>
            ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
