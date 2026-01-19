"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export const ComponentTab = () => {
  const [activeTab, setActiveTab] = useState<'exterior' | 'interior' | 'amenities'>('exterior');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [slidesToShow, setSlidesToShow] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const galleryImages = {
    exterior: [
  { src: '/exterior/exterior01.jpg', alt: 'Exterior view', offset: 'mt-8' },
  //{ src: '/exterior/exterior02.jpg', alt: 'Exterior view', offset: 'mb-8' },
 // { src: '/exterior/exterior03.jpg', alt: 'Exterior view', offset: 'mt-12' },
 // { src: '/exterior/exterior04.jpg', alt: 'Exterior view', offset: 'mb-12' },
  { src: '/exterior/exterior05.jpg', alt: 'Exterior view', offset: 'mt-8' },
  { src: '/exterior/exterior06.jpg', alt: 'Exterior view', offset: 'mb-8' },
  { src: '/exterior/exterior07.jpg', alt: 'Exterior view', offset: 'mt-12' },
  { src: '/exterior/exterior08.jpg', alt: 'Exterior view', offset: 'mb-12' },
 // { src: '/exterior/exterior09.jpg', alt: 'Exterior view', offset: 'mt-8' },
  { src: '/exterior/exterior010.jpg', alt: 'Exterior view', offset: 'mb-8' },
  { src: '/exterior/exterior011.jpg', alt: 'Exterior view', offset: 'mt-12' },
  { src: '/exterior/exterior012.jpg', alt: 'Exterior view', offset: 'mb-12' },
  { src: '/exterior/exterior013.jpeg', alt: 'Exterior view', offset: 'mt-8' },
],
interior: [
  { src: '/interior/interior01.jpg', alt: 'Interior view', offset: 'mt-8' },
  { src: '/interior/interior02.jpg', alt: 'Interior view', offset: 'mb-8' },
  { src: '/interior/interior03.jpg', alt: 'Interior view', offset: 'mt-12' },
  { src: '/interior/interior04.jpg', alt: 'Interior view', offset: 'mb-12' },
  { src: '/interior/interior05.jpg', alt: 'Interior view', offset: 'mt-8' },
  { src: '/interior/interior06.jpg', alt: 'Interior view', offset: 'mb-8' },
  { src: '/interior/interior07.jpg', alt: 'Interior view', offset: 'mt-12' },
  { src: '/interior/interior08.jpg', alt: 'Interior view', offset: 'mb-12' },
  { src: '/interior/interior09.jpg', alt: 'Interior view', offset: 'mt-8' },
  { src: '/interior/interior010.jpg', alt: 'Interior view', offset: 'mb-8' },
],


    amenities: [
      { src: '/images/property3.jpeg', alt: 'Amenities', offset: 'mt-8' },
      { src: '/images/property7.jpeg', alt: 'Amenities', offset: 'mb-12' },
      { src: '/images/property1.jpeg', alt: 'Amenities', offset: 'mt-12' },
      { src: '/images/property5.jpeg', alt: 'Amenities', offset: 'mb-8' },
    ],
  };

  const currentImages = galleryImages[activeTab];
  
  // Triple images for infinite loop
  const extendedImages = [...currentImages, ...currentImages, ...currentImages];

  // Responsive breakpoints
  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth >= 1280) {
        setSlidesToShow(5);
      } else if (window.innerWidth >= 1024) {
        setSlidesToShow(4);
      } else if (window.innerWidth >= 768) {
        setSlidesToShow(3);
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
      }, 3500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  // Handle infinite loop seamless reset
  useEffect(() => {
    // Reset when reaching end of second set
    if (currentSlide >= currentImages.length * 2) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(currentImages.length);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsTransitioning(true);
          });
        });
      }, 700);
      return () => clearTimeout(timer);
    }
    
    // Reset when going backward past first set
    if (currentSlide < currentImages.length) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(currentImages.length * 2 - slidesToShow);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setIsTransitioning(true);
          });
        });
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [currentSlide, currentImages.length, slidesToShow]);

  // Reset to middle set when changing tabs
  useEffect(() => {
    setIsTransitioning(false);
    setCurrentSlide(currentImages.length);
    const timer = setTimeout(() => {
      setIsTransitioning(true);
    }, 50);
    return () => clearTimeout(timer);
  }, [activeTab, currentImages.length]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
    setIsPlaying(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const swipeThreshold = 50; // Minimum distance for swipe detection
    
    if (Math.abs(distance) > swipeThreshold) {
      if (distance > 0) {
        // Swiped left - go to next
        setCurrentSlide((prev) => prev + 1);
      } else {
        // Swiped right - go to previous
        setCurrentSlide((prev) => prev - 1);
      }
    }
    
    // Reset touch positions
    setTouchStart(0);
    setTouchEnd(0);
    
    // Resume autoplay after 2 seconds
    setTimeout(() => setIsPlaying(true), 2000);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => prev - 1);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 2000);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => prev + 1);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 2000);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(currentImages.length + index);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 2000);
  };

  const slideWidth = 100 / slidesToShow;
  const transformValue = currentSlide * slideWidth;
  
  // Calculate actual index for dots
  const actualIndex = ((currentSlide % currentImages.length) + currentImages.length) % currentImages.length;

  return (
    <section className="bg-bg-surface py-12 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {/* Title & Location */}
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl md:text-5xl">
            YNS Indraprastha Residences
          </h2>
          <div className="mt-3 flex items-center justify-center gap-2 text-text-secondary">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-sm sm:text-base">
              Indraprastha, Ghaziabad, Uttar Pradesh
            </p>
          </div>
        </div>

        {/* Configuration & Price Box */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-border-light bg-bg-main shadow-lg">
          <div className="grid grid-cols-1 divide-y divide-border-light md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="p-6 text-center transition-colors duration-300 hover:bg-accent-gold/20 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                CONFIGURATION
              </p>
              <p className="mt-3 text-base font-medium text-text-primary sm:text-lg">
                2 &amp; 3 BHK Residences
              </p>
            </div>
            <div className="bg-bg-surface p-6 text-center transition-colors duration-300 hover:bg-accent-gold/20 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                STARTING PRICE
              </p>
              <p className="mt-3 text-base font-medium text-text-primary sm:text-lg">
                ₹ 22 Lakhs* Onwards
              </p>
            </div>
          </div>
        </div>

        {/* Premium Offerings Section */}
        <div className="mt-16 md:mt-20">
          {/* <div className="flex flex-col items-center">
            <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
              Premium Offerings for Elite Living
            </h2>
            <Image
              src="/text-underline.svg"
              width={400}
              height={90}
              alt=""
              className="my-4"
              priority
            />
          </div> */}

          {/* <div className="mt-8 grid grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border-light sm:font-">
            <div className="px-4">
              <p className="text-sm text-text-secondary sm:text-base">
                <span className="font-semibold text-text-primary">Land Parcel:</span> 1300 sq ft
              </p>
            </div>
            <div className="px-4">
              <p className="text-sm text-text-secondary sm:text-base">
                <span className="font-semibold text-text-primary">Floors:</span> 4 Floors per tower
              </p>
            </div>
            <div className="px-4">
              <p className="text-sm text-text-secondary sm:text-base">
                <span className="font-semibold text-text-primary">Total Units:</span> 8 units
              </p>
            </div>
          </div> */}

          {/* Visual Journey Title */}
          <div className="mt-12 flex flex-col items-center">
            <h3 className="text-xl font-medium text-text-primary sm:text-2xl">
              Visual Journey
            </h3>
            {/* <div className="mt-2 flex items-center gap-2">
              <div className="h-px w-20 bg-border-light"></div>
              <div className="h-2 w-2 rounded-full bg-accent-primary"></div>
              <div className="h-px w-20 bg-border-light"></div>
            </div> */}
          </div>

          {/* Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            {(['exterior', 'interior', 'amenities'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-2xl px-6 py-2.5 text-sm font-medium capitalize transition-all sm:px-8 sm:text-base ${
                  activeTab === tab
                    ? 'bg-accent-primary text-white shadow-lg'
                    : 'bg-transparent text-text-secondary hover:text-text-primary border border-border-light hover:border-accent-primary'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Infinite Loop Carousel with Swipe Support */}
          <div className="mt-12 -mx-4">
            <div className="relative overflow-visible">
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
                    key={`${activeTab}-${index}`}
                    className={`flex-shrink-0 px-3 ${image.offset}`}
                    style={{ width: `${slideWidth}%` }}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes={`(max-width: 768px) 100vw, (max-width: 1024px) 33vw, ${100 / slidesToShow}vw`}
                        className="object-cover hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                        draggable={false}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Controls - Reduced bottom padding */}
            <div className="mt-8 flex items-center justify-center gap-6">
              <button
                onClick={handlePrev}
                className="rounded-full bg-white p-3 shadow-xl transition-all hover:bg-accent-primary hover:text-white hover:scale-110 border-2 border-border-light"
                aria-label="Previous"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Dot Indicators */}
              {/* <div className="flex gap-2.5">
                {currentImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`rounded-full transition-all ${
                      actualIndex === index
                        ? 'w-10 h-3 bg-accent-primary'
                        : 'w-3 h-3 bg-border-light hover:bg-accent-gold'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div> */}

              <button
                onClick={handleNext}
                className="rounded-full bg-white p-3 shadow-xl transition-all hover:bg-accent-primary hover:text-white hover:scale-110 border-2 border-border-light"
                aria-label="Next"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
