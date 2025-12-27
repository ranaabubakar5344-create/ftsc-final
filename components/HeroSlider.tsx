// components/AdvancedSlider.tsx
'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Navigation, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';

interface AdvancedSlide {
  id: number;
  image: string;
  title: string;
  subtitle?: string;
  description: string;
  features?: string[];
  ctaText: string;
  ctaLink: string;
  overlayColor?: string;
}

interface AdvancedSliderProps {
  slides: AdvancedSlide[];
  variant?: 'dark-overlay' | 'text-panel' | 'gradient' | 'minimal';
}

export default function AdvancedSlider({ 
  slides, 
  variant = 'dark-overlay' 
}: AdvancedSliderProps) {
  
  // Overlay styles based on variant
  const getOverlayStyle = () => {
    switch(variant) {
      case 'dark-overlay':
        return 'bg-black/50';
      case 'text-panel':
        return 'bg-transparent';
      case 'gradient':
        return 'bg-gradient-to-b from-black/70 via-black/40 to-transparent';
      case 'minimal':
        return 'bg-black/30';
      default:
        return 'bg-black/50';
    }
  };

  // Text container style
  const getTextContainerStyle = () => {
    switch(variant) {
      case 'text-panel':
        return 'bg-black/70 backdrop-blur-md p-8 md:p-12 rounded-2xl border border-white/10 shadow-2xl';
      default:
        return '';
    }
  };

  return (
    <div className="relative group w-full h-screen max-h-[800px]">
      <Swiper
        modules={[EffectFade, Navigation, Autoplay]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={2000}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: '.custom-next',
          prevEl: '.custom-prev',
        }}
        loop={true}
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full overflow-hidden">

              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ 
                  backgroundImage: `url(${slide.image})`,
                  backgroundPosition: 'center center',
                  backgroundSize: 'cover'
                }}
              />

              {/* Overlay */}
              <div 
                className={`absolute inset-0 transition-all duration-700 ${getOverlayStyle()}`}
              />

              {/* Content Container */}
              <div className="relative z-10 h-full container mx-auto px-4 md:px-8 lg:px-12 flex items-center">
                <div className={`max-w-2xl ${getTextContainerStyle()}`}>

                  {/* Subtitle */}
                  {slide.subtitle && (
                    <span className="inline-block mb-4 text-sm md:text-base font-semibold px-4 py-2 rounded-full bg-red-700/40 text-red-100 border border-red-800/50">
                      {slide.subtitle}
                    </span>
                  )}

                  {/* Title */}
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 md:mb-6 leading-tight text-white drop-shadow-lg">
                    {slide.title}
                  </h1>

                  {/* Description */}
                  <p className="text-lg md:text-xl lg:text-2xl mb-6 text-white/90 leading-relaxed drop-shadow-md">
                    {slide.description}
                  </p>

                  {/* Features */}
                  {slide.features && slide.features.length > 0 && (
                    <ul className="mb-8 space-y-3">
                      {slide.features.map((feature, index) => (
                        <li key={index} className="flex items-start text-white text-base md:text-lg">
                          <span className="mr-3 mt-1 text-red-400">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap gap-4 md:gap-6">
                    <a
                      href={slide.ctaLink}
                      className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-600/40 min-w-[180px] flex items-center justify-center"
                    >
                      {slide.ctaText}
                      <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>

                    <a
                      href="/contact"
                      className="border-2 border-white/30 hover:border-red-500 bg-white/10 hover:bg-white hover:text-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center min-w-[180px]"
                    >
                      Contact Us
                      <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </a>
                  </div>

                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}

        {/* Navigation Buttons */}
        <button 
          className="custom-prev absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 bg-red-600/90 hover:bg-red-700 text-white p-4 rounded-full transition-all opacity-0 group-hover:opacity-100 shadow-2xl hover:scale-110 duration-300"
          aria-label="Previous slide"
        >
          <ChevronLeft size={28} />
        </button>
        <button 
          className="custom-next absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 bg-red-600/90 hover:bg-red-700 text-white p-4 rounded-full transition-all opacity-0 group-hover:opacity-100 shadow-2xl hover:scale-110 duration-300"
          aria-label="Next slide"
        >
          <ChevronRight size={28} />
        </button>

      </Swiper>

      {/* Progress Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              className="swiper-pagination-bullet w-3 h-3 bg-white/50 rounded-full cursor-pointer hover:bg-red-400 transition-all duration-300 hover:scale-125 focus:outline-none"
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
