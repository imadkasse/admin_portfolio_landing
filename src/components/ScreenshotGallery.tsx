import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, Maximize2 } from "lucide-react";
import { cn } from "../lib/utils";

interface Screenshot {
  src: string;
  title: string;
  description: string;
}

interface ScreenshotGalleryProps {
  version: "1" | "2" | "3";
  screenshots: Screenshot[];
}

export function ScreenshotGallery({ version, screenshots }: ScreenshotGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % screenshots.length);
  }, [screenshots.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  }, [screenshots.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "Escape") setIsLightboxOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const getSlideStyles = (index: number) => {
    const diff = index - currentIndex;
    const normalizedDiff = ((diff + screenshots.length) % screenshots.length);
    const adjustedDiff = normalizedDiff > screenshots.length / 2 
      ? normalizedDiff - screenshots.length 
      : normalizedDiff;

    if (adjustedDiff === 0) {
      return {
        x: 0,
        scale: 1,
        rotateY: 0,
        zIndex: 30,
        opacity: 1,
      };
    } else if (adjustedDiff === 1 || adjustedDiff === -screenshots.length + 1) {
      return {
        x: 280,
        scale: 0.85,
        rotateY: -25,
        zIndex: 20,
        opacity: 0.7,
      };
    } else if (adjustedDiff === -1 || adjustedDiff === screenshots.length - 1) {
      return {
        x: -280,
        scale: 0.85,
        rotateY: 25,
        zIndex: 20,
        opacity: 0.7,
      };
    } else if (adjustedDiff === 2 || adjustedDiff === -screenshots.length + 2) {
      return {
        x: 450,
        scale: 0.7,
        rotateY: -35,
        zIndex: 10,
        opacity: 0.4,
      };
    } else if (adjustedDiff === -2 || adjustedDiff === screenshots.length - 2) {
      return {
        x: -450,
        scale: 0.7,
        rotateY: 35,
        zIndex: 10,
        opacity: 0.4,
      };
    }
    return {
      x: 0,
      scale: 0.5,
      rotateY: 0,
      zIndex: 0,
      opacity: 0,
    };
  };

  if (version === "2") {
    return (
      <div className="py-24 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
        
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-6">
              <Maximize2 className="h-4 w-4 mr-2" />
              Interactive Gallery
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              See It In{' '}
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent animate-gradient">
                Action
              </span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Explore every feature. Click any screenshot to dive deeper into the experience.
            </p>
          </motion.div>

          {/* 3D Carousel Container */}
          <div className="relative h-[500px] perspective-1000">
            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              aria-label="Previous screenshot"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-slate-800/80 backdrop-blur-sm border border-violet-500/20 text-white hover:bg-violet-600/20 hover:border-violet-500/40 transition-all duration-300 group"
            >
              <ChevronLeft className="h-6 w-6 group-hover:scale-110 transition-transform" aria-hidden="true" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next screenshot"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-40 p-3 rounded-full bg-slate-800/80 backdrop-blur-sm border border-violet-500/20 text-white hover:bg-violet-600/20 hover:border-violet-500/40 transition-all duration-300 group"
            >
              <ChevronRight className="h-6 w-6 group-hover:scale-110 transition-transform" aria-hidden="true" />
            </button>

            {/* 3D Carousel */}
            <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: '1000px' }}>
              {screenshots.map((screenshot, index) => {
                const styles = getSlideStyles(index);
                return (
                  <motion.div
                    key={index}
                    initial={false}
                    animate={{
                      x: styles.x,
                      scale: styles.scale,
                      rotateY: styles.rotateY,
                      zIndex: styles.zIndex,
                      opacity: styles.opacity,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                    className="absolute w-[600px] cursor-pointer group"
                    onClick={() => index === currentIndex && setIsLightboxOpen(true)}
                    style={{
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {/* Card Container */}
                    <div className="relative">
                      {/* Glow effect */}
                      {index === currentIndex && (
                        <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/30 to-cyan-600/30 rounded-3xl blur-xl" />
                      )}
                      
                      {/* Screenshot */}
                      <div className="relative rounded-2xl overflow-hidden border border-violet-500/20 shadow-2xl bg-slate-900">
                        <img
                          src={screenshot.src}
                          alt={`${screenshot.title} - ${screenshot.description}`}
                          loading={index === currentIndex ? "eager" : "lazy"}
                          width="1200"
                          height="750"
                          className="w-full h-auto"
                        />
                        
                        {/* Overlay on hover for active slide */}
                        {index === currentIndex && (
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                            <div className="flex items-center space-x-2 text-white">
                              <ZoomIn className="h-5 w-5" />
                              <span className="text-sm font-medium">Click to expand</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Reflection */}
                      <div className="relative mt-2 opacity-30">
                        <div 
                          className="w-full h-24 rounded-2xl overflow-hidden"
                          style={{
                            transform: 'scaleY(-1)',
                            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 100%)',
                            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 100%)',
                          }}
                        >
                          <img
                            src={screenshot.src}
                            alt=""
                            className="w-full h-auto"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Caption */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-8"
          >
            <h3 className="text-2xl font-bold text-white mb-2">
              {screenshots[currentIndex].title}
            </h3>
            <p className="text-slate-400">
              {screenshots[currentIndex].description}
            </p>
          </motion.div>

          {/* Thumbnail Strip */}
          <div className="flex justify-center gap-3 mt-12" role="tablist" aria-label="Screenshot thumbnails">
            {screenshots.map((screenshot, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                role="tab"
                aria-selected={index === currentIndex}
                aria-label={`View ${screenshot.title}`}
                className={cn(
                  "relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all duration-300",
                  index === currentIndex
                    ? "border-violet-500 scale-110 shadow-lg shadow-violet-500/30"
                    : "border-slate-700 opacity-50 hover:opacity-80 hover:border-slate-500"
                )}
              >
                <img
                  src={screenshot.src}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                {index === currentIndex && (
                  <div className="absolute inset-0 bg-violet-500/20" />
                )}
              </button>
            ))}
          </div>

          {/* Progress Indicator */}
          <div className="flex justify-center gap-1 mt-6">
            {screenshots.map((_, index) => (
              <div
                key={index}
                className={cn(
                  "h-1 rounded-full transition-all duration-300",
                  index === currentIndex
                    ? "w-8 bg-gradient-to-r from-violet-500 to-cyan-500"
                    : "w-2 bg-slate-700"
                )}
              />
            ))}
          </div>
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {isLightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4"
              onClick={() => setIsLightboxOpen(false)}
            >
              <button
                aria-label="Close lightbox"
                className="absolute top-6 right-6 p-3 rounded-full bg-slate-800/80 text-white hover:bg-violet-600/20 transition-colors z-50"
                onClick={() => setIsLightboxOpen(false)}
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
              
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-6xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative rounded-2xl overflow-hidden border border-violet-500/20 shadow-2xl shadow-violet-500/20">
                  <img
                    src={screenshots[currentIndex].src}
                    alt={screenshots[currentIndex].title}
                    className="w-full h-auto"
                  />
                </div>
                <div className="mt-4 text-center">
                  <h3 className="text-xl font-bold text-white">
                    {screenshots[currentIndex].title}
                  </h3>
                  <p className="text-slate-400 mt-1">
                    {screenshots[currentIndex].description}
                  </p>
                </div>
                
                {/* Lightbox Navigation */}
                <button
                  onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 text-white hover:bg-violet-600/20 transition-colors"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-800/80 text-white hover:bg-violet-600/20 transition-colors"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Version 1 & 3 - Keep original carousel
  const containerStyles = {
    "1": "bg-gray-50",
    "3": "bg-gradient-to-b from-purple-950 to-slate-950",
  };

  const cardStyles = {
    "1": "bg-white border-gray-200 shadow-lg",
    "3": "bg-purple-950/50 border-purple-800/50 shadow-2xl shadow-pink-500/10",
  };

  const buttonStyles = {
    "1": "bg-white text-gray-900 hover:bg-gray-100 border-gray-200",
    "3": "bg-purple-900/50 text-white hover:bg-purple-800/50 border-purple-800/50",
  };

  const textStyles = {
    "1": { title: "text-gray-900", description: "text-gray-600" },
    "3": { title: "text-white", description: "text-purple-200/70" },
  };

  const styles = {
    container: containerStyles[version],
    card: cardStyles[version],
    button: buttonStyles[version],
    text: textStyles[version],
  };

  return (
    <div className={cn("py-20", styles.container)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className={cn("text-3xl md:text-4xl font-bold mb-4", styles.text.title)}>
            See It In Action
          </h2>
          <p className={cn("text-lg max-w-2xl mx-auto", styles.text.description)}>
            Explore the powerful admin dashboard that helps you manage your portfolio with ease.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          <motion.div
            className={cn(
              "relative rounded-2xl overflow-hidden border-2 transition-all duration-300",
              styles.card
            )}
            whileHover={{ scale: 1.01 }}
          >
            <div 
              className="relative aspect-[16/10] cursor-pointer group"
              onClick={() => setIsLightboxOpen(true)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={screenshots[currentIndex].src}
                  alt={screenshots[currentIndex].title}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-12 w-12" />
              </div>
            </div>

            <button
              onClick={prevSlide}
              className={cn(
                "absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full border transition-all duration-200",
                styles.button
              )}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            
            <button
              onClick={nextSlide}
              className={cn(
                "absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full border transition-all duration-200",
                styles.button
              )}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>

          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-6"
          >
            <h3 className={cn("text-xl font-semibold mb-2", styles.text.title)}>
              {screenshots[currentIndex].title}
            </h3>
            <p className={cn("text-sm", styles.text.description)}>
              {screenshots[currentIndex].description}
            </p>
          </motion.div>

          <div className="flex justify-center gap-2 mt-6">
            {screenshots.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  "w-3 h-3 rounded-full transition-all duration-200",
                  index === currentIndex
                    ? version === "1" ? "bg-blue-600 w-8" : "bg-pink-400 w-8"
                    : version === "1" ? "bg-gray-300 hover:bg-gray-400" : "bg-purple-800/50 hover:bg-purple-700/50"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
              onClick={() => setIsLightboxOpen(false)}
            >
              <X className="h-8 w-8" />
            </button>
            
            <motion.img
              src={screenshots[currentIndex].src}
              alt={screenshots[currentIndex].title}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}