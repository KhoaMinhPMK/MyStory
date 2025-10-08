/**
 * Hero Section Configuration
 * Centralized configuration for hero section content
 * This allows easy updates from admin panel
 */

import { getBackgroundUrl } from './assets.config';

export interface HeroSlide {
  id: string;
  storyId: string; // Link to story in database
  title: string;
  author: string;
  description: string;
  background: string; // Background image URL
  backgroundGradient: string; // Tailwind gradient classes
  ctaText: string;
  ctaLink: string;
}

/**
 * Hero slides configuration
 * Admin panel should be able to:
 * - Add/remove/reorder slides
 * - Update background images
 * - Edit text content
 * - Change CTA links
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-001',
    storyId: 'chat-001',
    title: 'Crush Nhắn Tin Cho Tôi',
    author: 'Tiểu My',
    description: 'Câu chuyện tình yêu học trò ngọt ngào qua từng tin nhắn. Liệu tôi có đủ can đảm để tỏ tình với crush qua điện thoại?',
    background: getBackgroundUrl('1.png'),
    backgroundGradient: 'from-[#a8ddfd]/30 via-transparent to-transparent',
    ctaText: 'Đọc ngay',
    ctaLink: '/story/chat-001'
  },
  {
    id: 'hero-002',
    storyId: 'chat-003',
    title: 'Nhầm Số, Đúng Người',
    author: 'Hạ Tinh',
    description: 'Nhắn nhầm tin cho người lạ, ai ngờ lại là duyên trời định. Một mối tình bắt đầu từ tin nhắn sai số.',
    background: getBackgroundUrl('2.png'),
    backgroundGradient: 'from-[#d6c0fe]/20 via-transparent to-transparent',
    ctaText: 'Khám phá',
    ctaLink: '/story/chat-003'
  },
  {
    id: 'hero-003',
    storyId: 'rec-004',
    title: 'Trọng Sinh Báo Thù',
    author: 'Phượng Hoàng',
    description: 'Chết oan ức, được trọng sinh về quá khứ. Đời này, ta sẽ không để bất kỳ ai hại mình nữa!',
    background: getBackgroundUrl('3.png'),
    backgroundGradient: 'from-[#f3c9f9]/25 via-transparent to-transparent',
    ctaText: 'Bắt đầu đọc',
    ctaLink: '/story/rec-004'
  },
  {
    id: 'hero-004',
    storyId: 'short-006',
    title: 'Mưa Rơi Trên Phố Cũ',
    author: 'Thu Hà',
    description: 'Những cơn mưa tháng mười, phố cũ vắng người. Ký ức về một thời đã xa.',
    background: getBackgroundUrl('4.png'),
    backgroundGradient: 'from-[#a8b1fc]/30 via-transparent to-transparent',
    ctaText: 'Đọc truyện',
    ctaLink: '/story/short-006'
  }
];

/**
 * Hero section settings
 */
export const HERO_SETTINGS = {
  autoPlayEnabled: true,
  autoPlayInterval: 5000, // milliseconds
  showNavigationArrows: true,
  showPagination: true,
  transitionDuration: 500, // milliseconds
  maxSlides: 10, // Maximum number of slides allowed
};

/**
 * Get hero slide by ID
 */
export const getHeroSlideById = (id: string): HeroSlide | undefined => {
  return HERO_SLIDES.find(slide => slide.id === id);
};

/**
 * Get hero slide by story ID
 */
export const getHeroSlideByStoryId = (storyId: string): HeroSlide | undefined => {
  return HERO_SLIDES.find(slide => slide.storyId === storyId);
};

/**
 * Validate hero slide data (for admin panel)
 */
export const validateHeroSlide = (slide: Partial<HeroSlide>): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!slide.title || slide.title.trim().length === 0) {
    errors.push('Title is required');
  }

  if (!slide.author || slide.author.trim().length === 0) {
    errors.push('Author is required');
  }

  if (!slide.description || slide.description.trim().length === 0) {
    errors.push('Description is required');
  }

  if (!slide.storyId || slide.storyId.trim().length === 0) {
    errors.push('Story ID is required');
  }

  if (!slide.background || slide.background.trim().length === 0) {
    errors.push('Background image is required');
  }

  if (slide.title && slide.title.length > 100) {
    errors.push('Title must be less than 100 characters');
  }

  if (slide.description && slide.description.length > 300) {
    errors.push('Description must be less than 300 characters');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Admin panel helper functions
 * These will be used when implementing the admin panel
 */
export const heroAdminHelpers = {
  /**
   * Add new hero slide (future implementation)
   */
  async addHeroSlide(slide: Omit<HeroSlide, 'id'>): Promise<HeroSlide> {
    // This will call API endpoint POST /api/admin/hero-slides
    console.log('Add hero slide:', slide);
    throw new Error('Not implemented - requires API integration');
  },

  /**
   * Update hero slide (future implementation)
   */
  async updateHeroSlide(id: string, updates: Partial<HeroSlide>): Promise<HeroSlide> {
    // This will call API endpoint PATCH /api/admin/hero-slides/:id
    console.log('Update hero slide:', id, updates);
    throw new Error('Not implemented - requires API integration');
  },

  /**
   * Delete hero slide (future implementation)
   */
  async deleteHeroSlide(id: string): Promise<boolean> {
    // This will call API endpoint DELETE /api/admin/hero-slides/:id
    console.log('Delete hero slide:', id);
    throw new Error('Not implemented - requires API integration');
  },

  /**
   * Reorder hero slides (future implementation)
   */
  async reorderHeroSlides(slideIds: string[]): Promise<boolean> {
    // This will call API endpoint POST /api/admin/hero-slides/reorder
    console.log('Reorder hero slides:', slideIds);
    throw new Error('Not implemented - requires API integration');
  },

  /**
   * Upload hero background image (future implementation)
   */
  async uploadHeroBackground(file: File): Promise<string> {
    // This will call API endpoint POST /api/admin/upload/hero-background
    console.log('Upload hero background:', file.name);
    throw new Error('Not implemented - requires API integration');
  }
};
