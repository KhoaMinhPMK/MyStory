'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { TrendingUp, Clock, Star, Flame } from 'lucide-react';
import { Story } from '@/types/story.types';
import { StoryService } from '@/services/story.service';
import StoryCard from '@/components/common/StoryCard';

/**
 * Featured Stories Section - Showcase trending and popular stories
 */
export default function FeaturedSection() {
  const [featuredStories, setFeaturedStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedStories();
  }, []);

  const loadFeaturedStories = async () => {
    try {
      const stories = await StoryService.getFeaturedStories(8);
      setFeaturedStories(stories);
    } catch (error) {
      console.error('Failed to load featured stories:', error);
    } finally {
      setLoading(false);
    }
  };
  const categories = [
    {
      icon: <Flame className="w-6 h-6" />,
      title: 'Đang Hot',
      color: 'from-[#a8b1fc] to-[#d6c0fe]',
      href: '/trending',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Xu hướng',
      color: 'from-[#a8b1fc] to-[#d6c0fe]',
      href: '/trending',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Mới cập nhật',
      color: 'from-[#a8b1fc] to-[#d6c0fe]',
      href: '/recent',
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: 'Yêu thích',
      color: 'from-[#a8b1fc] to-[#d6c0fe]',
      href: '/favorites',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white via-[#a8ddfd]/5 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#a8b1fc] via-[#d6c0fe] to-[#f3c9f9] bg-clip-text text-transparent mb-4">
            Khám phá truyện hay
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tuyển chọn những câu chuyện đặc sắc nhất từ cộng đồng
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category, index) => (
            <Link
              key={index}
              href={category.href}
              className="group relative overflow-hidden rounded-2xl p-6 bg-white hover:bg-gradient-to-br hover:from-white hover:to-[#a8ddfd]/10 shadow-lg hover:shadow-2xl hover:shadow-[#d6c0fe]/20 transition-all duration-500 transform hover:scale-105 active:scale-95"
            >
              {/* Icon with gradient */}
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                {category.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[#a8b1fc] transition-colors duration-500">
                {category.title}
              </h3>

              {/* Arrow indicator */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-500">
                <svg className="w-6 h-6 text-[#a8b1fc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Placeholder for story cards */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-2xl h-80 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredStories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
