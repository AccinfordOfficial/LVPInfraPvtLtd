import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Play, Pause } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const slideInterval = useRef<NodeJS.Timeout | null>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  const slides = [
    {
      id: 1,
      title: "LVP INFRA",
      subtitle: "FUTURE LIVING",
      description: "Experience the pinnacle of modern construction where innovation meets timeless elegance. We build not just structures, but legacies.",
      image: "https://images.unsplash.com/photo-1600596542815-e32cbb7e3240?q=80&w=3870&auto=format&fit=crop", // 8k Luxury Villa
      primaryCTA: "START PROJECT",
      secondaryCTA: "EXPLORE WORK",
      accent: "from-green-400 to-emerald-600"
    },
    {
      id: 2,
      title: "ARCHITECTURAL",
      subtitle: "MASTERPIECES",
      description: "Crafting iconic skylines and commercial hubs with precision engineering and sustainable design philosophies.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=3870&auto=format&fit=crop", // 8k Skyscraper
      primaryCTA: "OUR SERVICES",
      secondaryCTA: "VIEW PORTFOLIO",
      accent: "from-emerald-400 to-teal-600"
    },
    {
      id: 3,
      title: "INTERIOR",
      subtitle: "REDEFINED",
      description: "Transform your spaces into sanctuaries of comfort and style. Bespoke interior designs that reflect your unique personality.",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=3870&auto=format&fit=crop", // 8k Modern Interior
      primaryCTA: "GET QUOTE",
      secondaryCTA: "DESIGN GALLERY",
      accent: "from-green-300 to-lime-600"
    },
    {
      id: 4,
      title: "COMMERCIAL",
      subtitle: "EXCELLENCE",
      description: "State-of-the-art office spaces and retail complexes designed for productivity and modern business needs.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=3870&auto=format&fit=crop", // 8k Office
      primaryCTA: "CONSULT NOW",
      secondaryCTA: "PROJECTS",
      accent: "from-teal-400 to-green-600"
    }
  ];

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [currentSlide, isPlaying]);

  const startTimer = () => {
    stopTimer();
    if (isPlaying) {
      progressInterval.current = setInterval(() => {
        setProgress(prev => (prev >= 100 ? 0 : prev + 0.5));
      }, 30);
      slideInterval.current = setInterval(() => {
        nextSlide();
      }, 6000);
    }
  };

  const stopTimer = () => {
    if (slideInterval.current) clearInterval(slideInterval.current);
    if (progressInterval.current) clearInterval(progressInterval.current);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };



  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gray-900 text-white">
      {/* Main Slideshow */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
        >
          {/* Background Image with Ken Burns Effect */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={slide.image}
              alt={slide.title}
              className={`w-full h-full object-cover transform transition-transform duration-[8000ms] ease-out ${index === currentSlide ? 'scale-110' : 'scale-100'
                }`}
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl space-y-6">

                {/* Animated Badge */}
                <div className={`inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full transform transition-all duration-700 delay-100 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  <span className="text-sm font-medium tracking-wider uppercase text-green-300">Premium Architecture</span>
                </div>

                {/* Main Typography */}
                <div className="overflow-hidden">
                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight shadow-black drop-shadow-2xl">
                    <span className={`block transform transition-transform duration-700 delay-200 ${index === currentSlide ? 'translate-y-0' : 'translate-y-full'}`} style={{ fontFamily: 'Conthrax, sans-serif' }}>
                      {slide.title}
                    </span>
                    <span className={`block text-transparent bg-clip-text bg-gradient-to-r ${slide.accent} transform transition-transform duration-700 delay-300 ${index === currentSlide ? 'translate-y-0' : 'translate-y-full'}`} style={{ fontFamily: 'Conthrax, sans-serif' }}>
                      {slide.subtitle}
                    </span>
                  </h1>
                </div>

                {/* Description */}
                <p className={`text-xl md:text-2xl text-gray-300 max-w-2xl leading-relaxed transform transition-all duration-700 delay-500 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  {slide.description}
                </p>

                {/* Buttons */}
                <div className={`flex flex-wrap gap-4 pt-8 transform transition-all duration-700 delay-700 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <Link
                    to="/quote"
                    className="group relative px-8 py-4 bg-green-600 text-white font-bold rounded-full overflow-hidden shadow-lg shadow-green-600/30 hover:shadow-green-500/50 transition-all duration-300"
                  >
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
                    <span className="relative flex items-center gap-2">
                      {slide.primaryCTA} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>

                  <Link
                    to="/projects"
                    className="group px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/20 text-white font-bold rounded-full hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
                  >
                    <span>{slide.secondaryCTA}</span>
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Bottom Controls Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-black/20 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Controls */}
            <div className="flex items-center gap-6">
              <button onClick={togglePlayPause} className="text-white/80 hover:text-green-400 transition-colors">
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              </button>
              <div className="flex items-center gap-2">
                <button onClick={prevSlide} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/80">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-white/50 text-sm font-mono">
                  {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
                <button onClick={nextSlide} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/80">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Progress Bar for Desktop */}
            <div className="hidden md:flex items-center flex-1 mx-12">
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Next Slide Preview */}
            <div className="hidden md:flex items-center gap-4 group cursor-pointer" onClick={nextSlide}>
              <div className="text-right">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Next Slide</p>
                <p className="text-sm font-bold text-white group-hover:text-green-400 transition-colors truncate max-w-[150px]">
                  {slides[(currentSlide + 1) % slides.length].title}
                </p>
              </div>
              <div className="relative w-16 h-10 rounded-lg overflow-hidden border border-white/20 group-hover:border-green-500/50 transition-colors">
                <img
                  src={slides[(currentSlide + 1) % slides.length].image}
                  alt="Next"
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default HeroCarousel;
