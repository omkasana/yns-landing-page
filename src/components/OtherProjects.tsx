"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

interface CarouselImage {
  src: string;
  caption: string;
  offset: string;
}

interface OtherProjectsCarouselProps {
  images?: CarouselImage[];
  autoPlayInterval?: number;
  title?: string;
  subtitle?: string;
}

export const OtherProjectsCarousel = ({
  images: propImages,
  autoPlayInterval = 4000,
  title = "Other Projects",
  subtitle = "Swipe to explore our portfolio"
}: OtherProjectsCarouselProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [slidesToShow, setSlidesToShow] = useState(1);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const defaultImages: CarouselImage[] = [
    { src: "/images/property1.jpeg", caption: "Modern apartment exterior", offset: 'translate-y-8' },
    { src: "/images/property2.jpeg", caption: "Spacious 2 BHK living room", offset: '-translate-y-6' },
    { src: "/images/property3.jpeg", caption: "Elegant 3 BHK master bedroom", offset: 'translate-y-12' },
    { src: "/images/property4.jpeg", caption: "Modular kitchen with appliances", offset: '-translate-y-4' },
    { src: "/images/property5.jpeg", caption: "Community clubhouse & gym", offset: 'translate-y-10' },
    { src: "/images/property6.jpeg", caption: "Children's play area", offset: '-translate-y-8' },
    { src: "/images/property7.jpeg", caption: "Landscaped gardens", offset: 'translate-y-6' },
  ];

  const images = propImages || defaultImages;
  const extendedImages = [...images, ...images, ...images];

  // Responsive breakpoints
  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth >= 1536) {
        setSlidesToShow(4);
      } else if (window.innerWidth >= 1024) {
        setSlidesToShow(3);
      } else if (window.innerWidth >= 640) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(1);
      }
    };

    updateSlidesToShow();
    window.addEventListener('resize', updateSlidesToShow);
    return () => window.removeEventListener('resize', updateSlidesToShow);
  }, []);

  // Auto-play with infinite loop
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentSlide((prev) => prev + 1);
      }, autoPlayInterval);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, autoPlayInterval]);

  // Handle infinite loop seamless reset
  useEffect(() => {
    if (currentSlide >= images.length * 2) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(images.length);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsTransitioning(true);
          });
        });
      }, 700);
      return () => clearTimeout(timer);
    }
    
    if (currentSlide < images.length) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(images.length);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsTransitioning(true);
          });
        });
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [currentSlide, images.length]);

  // Initialize to middle set
  useEffect(() => {
    setCurrentSlide(images.length);
  }, [images.length]);

  // Touch gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setIsPlaying(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const swipeThreshold = 75;
    
    if (Math.abs(distance) > swipeThreshold) {
      if (distance > 0) {
        setCurrentSlide((prev) => prev + 1);
      } else {
        setCurrentSlide((prev) => prev - 1);
      }
    }
    
    setTouchStart(0);
    setTouchEnd(0);
    setTimeout(() => setIsPlaying(true), 3000);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => prev - 1);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 3000);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => prev + 1);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 3000);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(images.length + index);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 3000);
  };

  const slideWidth = 100 / slidesToShow;
  const transformValue = currentSlide * slideWidth;
  const actualIndex = ((currentSlide % images.length) + images.length) % images.length;

  return (
    <section className="bg-bg-surface py-16 md:py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center">
          <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            {title}
          </h2>
          {/* <div className="mt-3 flex items-center gap-3">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-border-light"></div>
            <div className="h-2.5 w-2.5 rounded-full bg-accent-primary"></div>
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-border-light"></div>
          </div> */}
        </div>
        
        <p className="mt-4 text-center text-sm text-text-secondary">
          {subtitle}
        </p>

        {/* Seamless Carousel - No container background */}
        <div className="mt-12 py-8 md:py-12">
          <div className="overflow-visible">
            <div
              className={`flex ${isTransitioning ? 'transition-transform duration-700 ease-in-out' : ''}`}
              style={{ 
                transform: `translateX(-${transformValue}%)`,
              }}
              onMouseEnter={() => setIsPlaying(false)}
              onMouseLeave={() => setIsPlaying(true)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {extendedImages.map((image, index) => (
                <div 
                  key={`gallery-${index}`}
                  className={`flex-shrink-0 px-2 sm:px-3 md:px-4 transition-transform duration-700 ${image.offset}`}
                  style={{ width: `${slideWidth}%` }}
                >
                  <div className="relative aspect-[16/11] overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl group">
                    <Image
                      src={image.src}
                      alt={image.caption}
                      fill
                      sizes={`(max-width: 640px) 100vw, (max-width: 1024px) ${100 / Math.min(slidesToShow, 3)}vw, ${100 / slidesToShow}vw`}
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                      quality={85}
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q=="
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Navigation Controls */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              onClick={handlePrev}
              className="rounded-full bg-white mt-8 p-3 shadow-xl transition-all hover:bg-accent-primary hover:text-white hover:scale-110 border-2 border-border-light"
              aria-label="Previous slide"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dot Indicators */}
            {/* <div className="flex gap-2.5">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`rounded-full transition-all duration-300 ${
                    actualIndex === index
                      ? 'w-10 h-3 bg-accent-primary shadow-md'
                      : 'w-3 h-3 bg-border-light hover:bg-accent-gold hover:scale-125'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div> */}

            <button
              onClick={handleNext}
              className="rounded-full bg-white mt-8  p-3 shadow-xl transition-all hover:bg-accent-primary hover:text-white hover:scale-110 border-2 border-border-light"
              aria-label="Next slide"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* <p className="mt-6 text-center text-sm font-medium text-text-primary">
          {images[actualIndex].caption}
        </p> */}
      </div>
    </section>
  );
};
