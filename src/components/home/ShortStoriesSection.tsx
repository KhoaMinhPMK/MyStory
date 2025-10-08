'use client';

import { useEffect, useState, useRef } from 'react';
import { ChevronRight, ChevronLeft, BookOpen } from 'lucide-react';
import Link from 'next/link';
import StoryCard from '@/components/common/StoryCard';
import { Story } from '@/types/story.types';
import { StoryService } from '@/services/story.service';

/**
 * ShortStoriesSection Component
 * Hiển thị danh sách Truyện Ngắn với slider
 * Features: Horizontal scroll, navigation buttons, responsive
 */
export default function ShortStoriesSection() {
  const [stories, setStories] = useState<Story[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadStories = async () => {
      try {
        setIsLoading(true);
        const data = await StoryService.getShortStories(); // Get all stories
        setStories(data);
      } catch (error) {
        console.error('Failed to load short stories:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadStories();
  }, []);

  const updateScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const cardWidth = 280;
      const scrollAmount = cardWidth * 3;
      
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      
      setTimeout(updateScrollButtons, 300);
    }
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [stories]);

  if (isLoading) {
    return (
      <section className="py-16 bg-gradient-to-b from-[#a8ddfd]/5 to-white">
        <div className="container mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-10 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="flex gap-6 overflow-hidden">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="min-w-[260px] h-96 bg-gray-200 rounded-2xl"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-[#a8ddfd]/5 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#a8b1fc] to-[#d6c0fe] flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                Truyện Ngắn
              </h2>
            </div>
            <p className="text-gray-500 ml-13">
              Những câu chuyện ngắn gọn nhưng đầy cảm xúc
            </p>
          </div>

          {/* View More Button */}
          <Link
            href="/stories/short"
            className="group hidden md:flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#a8b1fc] to-[#d6c0fe] hover:from-[#a8b1fc]/90 hover:to-[#d6c0fe]/90 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:shadow-[#d6c0fe]/30 transition-all duration-500 transform hover:scale-105"
          >
            <span>Xem thêm</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-500" />
          </Link>
        </div>

        {/* Slider Container */}
        <div className="relative group">
          {/* Left Navigation Button */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/95 backdrop-blur-sm hover:bg-gradient-to-r hover:from-[#a8b1fc] hover:to-[#d6c0fe] text-gray-700 hover:text-white rounded-full shadow-xl flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Stories Slider */}
          <div
            ref={scrollContainerRef}
            onScroll={updateScrollButtons}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {stories.map((story, index) => (
              <div key={story.id} className="min-w-[260px] flex-shrink-0">
                <StoryCard story={story} priority={index < 3} />
              </div>
            ))}
          </div>

          {/* Right Navigation Button */}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/95 backdrop-blur-sm hover:bg-gradient-to-r hover:from-[#a8b1fc] hover:to-[#d6c0fe] text-gray-700 hover:text-white rounded-full shadow-xl flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Mobile View More Button */}
        <div className="md:hidden flex justify-center mt-8">
          <Link
            href="/stories/short"
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#a8b1fc] to-[#d6c0fe] text-white font-semibold rounded-full shadow-lg"
          >
            <span>Xem thêm</span>
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Hide scrollbar CSS */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
