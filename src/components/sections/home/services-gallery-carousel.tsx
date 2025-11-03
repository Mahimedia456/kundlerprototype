"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

type Slide = {
  bgImage: string;
  title: string;
  titleClassName: string;
  genre: string;
  tagline: string;
};

const slides: Slide[] = [
  {
    bgImage: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/1250x703-13.jpg',
    title: 'Slow Horses',
    titleClassName: "font-['Georgia',_serif] font-bold text-5xl sm:text-6xl md:text-[88px] tracking-tighter text-stone-200",
    genre: "Thriller",
    tagline: "Old sins cast new shadows.",
  },
  {
    bgImage: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/1250x703-16.jpg',
    title: 'The Snoopy Show',
    titleClassName: "font-sans font-extrabold text-5xl sm:text-6xl uppercase tracking-wide",
    genre: 'Animation',
    tagline: 'Happiness is a Halloween tradition.',
  },
  {
    bgImage: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/1250x703-18.jpg',
    title: 'Hijack',
    titleClassName: "font-sans font-extrabold text-6xl md:text-7xl uppercase tracking-wider",
    genre: 'Action',
    tagline: '600,000 square miles. Nowhere to hide.',
  },
  {
    bgImage: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/1250x703-20.jpg',
    title: 'The Morning Show',
    titleClassName: "font-sans font-bold text-4xl sm:text-5xl md:text-[52px] uppercase tracking-wider leading-tight",
    genre: 'Drama',
    tagline: 'The truth is the top story.',
  },
  {
    bgImage: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/1250x703-22.jpg',
    title: 'Loot',
    titleClassName: "font-['Georgia',_serif] font-bold text-7xl md:text-8xl",
    genre: 'Comedy',
    tagline: 'She’s putting wealth to work.',
  },
  {
    bgImage: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/1250x703-24.jpg',
    title: 'Still',
    titleClassName: "font-sans font-bold text-6xl sm:text-7xl tracking-wide",
    genre: 'Documentary',
    tagline: 'Ben Stiller gets personal as he tells the story of his comedy-icon parents.',
  },
  {
    bgImage: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/1250x703-26.jpg',
    title: 'Echo 3',
    titleClassName: "font-sans font-extrabold text-6xl md:text-7xl uppercase tracking-wider",
    genre: 'Thriller',
    tagline: 'Inspired by a true story of survival.',
  },
  {
    bgImage: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/1250x703-28.jpg',
    title: 'Ted Lasso',
    titleClassName: "font-sans font-extrabold text-5xl sm:text-6xl md:text-7xl uppercase tracking-wide",
    genre: 'Comedy',
    tagline: 'Winner of 13 Emmy® Awards',
  },
  {
    bgImage: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/1250x703-30.jpg',
    title: 'Bad Monkey',
    titleClassName: "font-['Georgia',_serif] font-bold text-5xl sm:text-6xl md:text-7xl",
    genre: 'Drama',
    tagline: 'Curiosity kills.',
  }
];

const APPLE_TV_LOGO_URL = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6a867288-d612-4420-a486-f99d33960f37-apple-com/assets/images/logo_hero_light__d7t8cya4x26a_large-14.png";

const AppleTvPlusCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full aspect-[1250/703] max-h-[703px] min-h-[500px] bg-black overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            currentIndex === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={currentIndex !== index}
        >
          {/* Background Image */}
          <Image
            src={slide.bgImage}
            alt={slide.title}
            layout="fill"
            objectFit="cover"
            priority={index === 0}
          />
          {/* Gradient Overlays for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent w-full md:w-3/5"></div>
          
          <div className="absolute inset-y-0 w-full max-w-6xl mx-auto px-6 md:px-12 flex items-center">
            <div className="w-full md:w-1/2 lg:w-2/5">
              
              <p className="text-white text-lg font-semibold tracking-wide">
                <span className="font-bold">{slide.genre}</span>
                {slide.tagline && ` · ${slide.tagline}`}
              </p>

              <a href="#" className="inline-block bg-white text-black text-xs font-medium py-2 px-4 rounded-full mt-5 hover:bg-neutral-200 transition-colors">
                Stream now
              </a>
            </div>
          </div>
          
          {/* Using a separate container for the title to position it independently */}
          <div className="absolute inset-y-0 w-full max-w-6xl mx-auto px-6 md:px-12 flex items-center md:items-start md:pt-40">
             <div className="w-full md:w-1/2 lg:w-2/5">
                <h3 className={`${slide.titleClassName} text-white break-words`}>
                   {slide.title}
                </h3>
             </div>
          </div>

          <Image
            src={APPLE_TV_LOGO_URL}
            alt="Apple TV+"
            width={83}
            height={25}
            className="absolute top-8 right-8 md:top-12 md:right-16"
          />
        </div>
      ))}

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <ul className="flex items-center justify-center gap-x-3">
          {slides.map((_, index) => (
            <li key={index}>
              <button
                aria-label={`Go to slide ${index + 1}`}
                className={`w-2 h-2 rounded-full transition-colors ${
                  currentIndex === index ? 'bg-white' : 'bg-white/40 hover:bg-white/70'
                }`}
                onClick={() => setCurrentIndex(index)}
              ></button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AppleTvPlusCarousel;