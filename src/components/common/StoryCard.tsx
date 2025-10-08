'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { Story } from '@/types/story.types';
import { formatViews, statusLabels } from '@/services/story.service';

/**
 * StoryCard Component
 * Reusable card component for displaying story information
 * 
 * @param story - Story data object
 * @param priority - Image loading priority (for above-the-fold content)
 */

interface StoryCardProps {
  story: Story;
  priority?: boolean;
}

export default function StoryCard({ story, priority = false }: StoryCardProps) {
  return (
    <Link
      href={`/story/${story.id}`}
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-[#d6c0fe]/20 overflow-hidden transition-all duration-500 transform hover:scale-105 active:scale-95"
    >
      {/* Thumbnail Image */}
      <div className="relative h-64 bg-gradient-to-br from-[#a8ddfd]/20 via-[#d6c0fe]/20 to-[#f3c9f9]/20 overflow-hidden">
        <Image
          src={story.thumbnail}
          alt={story.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        
        {/* Status Badge */}
        <div className="absolute top-3 left-3 px-3 py-1 bg-gradient-to-r from-[#a8b1fc] to-[#d6c0fe] text-white text-xs font-semibold rounded-full shadow-lg">
          {statusLabels[story.status]}
        </div>

        {/* Premium Badge */}
        {story.isPremium && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-semibold rounded-full shadow-lg">
            VIP
          </div>
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2 group-hover:text-[#a8b1fc] transition-colors duration-500 break-words">
          {story.title}
        </h3>

        {/* Author */}
        <p className="text-sm text-gray-500 mb-3 truncate">
          {story.author.name}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm">
          {/* Rating */}
          <span className="flex items-center space-x-1 text-yellow-500">
            <Star className="w-4 h-4 fill-yellow-400" />
            <span className="font-semibold text-gray-700">{story.rating}</span>
          </span>

          {/* Views */}
          <span className="text-gray-400">
            {formatViews(story.totalViews)} đọc
          </span>

          {/* Chapters */}
          <span className="text-gray-400">
            {story.totalChapters} ch
          </span>
        </div>

        {/* Genres (optional - shown on hover) */}
        <div className="mt-3 flex flex-wrap gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {story.genres.slice(0, 2).map((genre, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 bg-[#a8ddfd]/10 text-[#a8b1fc] text-xs rounded-full"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
