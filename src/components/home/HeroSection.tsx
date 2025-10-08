'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Info, Star } from 'lucide-react';
import { HERO_SLIDES, HERO_SETTINGS } from '@/config/hero.config';

/**
 * Hero Carousel Section - Netflix-style slider with story covers
 * Features: Auto-slide, Manual navigation, Story info overlay
 * Data: Centralized in hero.config.ts for easy admin panel integration
 */
export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(HERO_SETTINGS.autoPlayEnabled);

  // Story data with cover images
  const stories = [
    {
      id: 1,
      image: '/assets/backgrounds/1.png',
      title: 'Cô Vợ Câm',
      subtitle: 'Tổng Tài Hãy Yêu Đi!',
      author: 'Vô Nhất Vô Bửu',
      description: '"Chỉ là một con câm, tại sao tôi phải kết hôn với cô chứ?" - Cuộc hôn nhân giữa cô gái mất tiếng và vị CEO lạnh lùng, liệu tình yêu có thể tan chảy trái tim băng giá?',
      rating: 9.2,
      episodes: 'CEO',
      year: '2025',
      duration: '145 chương',
      tags: ['Tổng Tài', 'Ngôn Tình', 'Lãng Mạn', 'Drama'],
    },
    {
      id: 2,
      image: '/assets/backgrounds/2.png',
      title: 'Yêu Anh, Bang Chủ Ác Ma',
      subtitle: 'Tình Yêu Giữa Giang Hồ',
      author: 'Song Tử',
      description: 'Khi nàng - một nữ hiệp chính nghĩa gặp gỡ hắn - bang chủ tà đạo khét tiếng. Giữa trắng đen, thiện ác, tình yêu nảy nở như làn gió đưa hoa anh đào rơi...',
      rating: 8.8,
      episodes: 'Đã Full',
      year: '2024',
      duration: '280 chương',
      tags: ['Cổ Trang', 'Võng Du', 'Hành Động', 'Lãng Mạn'],
    },
    {
      id: 3,
      image: '/assets/backgrounds/3.png',
      title: 'Vợ Nhỏ Nhút Nhát, Chồng À! Anh Đừng Qua Đây',
      subtitle: 'Tình Yêu Ngọt Ngào Sau Hôn Nhân',
      author: 'Tiểu Cam Cam',
      description: 'Cô vợ nhút nhát luôn né tránh chồng, nhưng anh lại ngày càng say đắm. Từ hôn nhân hợp đồng đến tình yêu chân thành, liệu cô có dám đón nhận trái tim anh?',
      rating: 9.0,
      episodes: 'Còn tiếp',
      year: '2025',
      duration: '156 chương',
      tags: ['Ngôn Tình', 'Hài Hước', 'Ngọt Ngào', 'Hiện Đại'],
    },
    {
      id: 4,
      image: '/assets/backgrounds/4.png',
      title: 'Long Vương Trở Lại',
      subtitle: 'Vương Giả Tái Xuất',
      author: 'Cuồng Phong',
      description: 'Năm năm ẩn dật, giờ đây Long Vương trở về với quyền lực và sức mạnh tuyệt đối. Kẻ thù run sợ, giang sơn chấn động, huyền thoại của một đế vương bắt đầu...',
      rating: 9.5,
      episodes: 'Còn tiếp',
      year: '2025',
      duration: '320 chương',
      tags: ['Huyền Huyễn', 'Hành Động', 'Tu Tiên', 'Xuyên Không'],
    },
  ];

  const totalSlides = HERO_SLIDES.length;

  // Auto-slide effect
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, HERO_SETTINGS.autoPlayInterval);

    return () => clearInterval(interval);
  }, [isAutoPlaying, totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const currentStory = HERO_SLIDES[currentSlide];

  return (
    <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden">
      {/* Slides Container */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-105'
            }`}
          >
            {/* Background Image */}
            <Image
              src={slide.background}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
              quality={100}
            />
            {/* Gradient Overlays - Dynamic color based on story */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
            <div className={`absolute inset-0 bg-gradient-to-t ${slide.backgroundGradient}`}></div>
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-3 drop-shadow-2xl leading-tight animate-fadeIn break-words hyphens-none">
            {currentStory.title}
          </h1>

          {/* Author */}
          <p className="text-sm md:text-base text-[#addeff] mb-6 font-normal italic drop-shadow-lg break-words">
            - {currentStory.author} -
          </p>

          {/* Description */}
          <p className="text-base md:text-lg text-white/90 mb-8 leading-relaxed drop-shadow-lg line-clamp-3 break-words">
            {currentStory.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={currentStory.ctaLink}
              className="group inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white hover:bg-white/90 text-black font-bold text-lg rounded-full shadow-2xl transform hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Play className="w-6 h-6 fill-black" />
              <span>{currentStory.ctaText}</span>
            </Link>

            <Link
              href={currentStory.ctaLink}
              className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold text-lg rounded-full border-2 border-white/40 shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Info className="w-6 h-6" />
              <span>Chi tiết</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-16 md:h-16 bg-black/50 hover:bg-black/70 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
      >
        <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-16 md:h-16 bg-black/50 hover:bg-black/70 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
      >
        <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
      </button>

      {/* Slide Indicators */}
      {HERO_SETTINGS.showPagination && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? 'w-8 h-2 bg-white'
                  : 'w-2 h-2 bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Bottom Fade - Gradient to match pastel theme */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/50 to-transparent z-10"></div>
    </section>
  );
}
