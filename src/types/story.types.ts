/**
 * Story Types & Interfaces
 * Chuẩn hóa data structure để dễ dàng tích hợp với backend
 */

// Enum cho loại truyện
export enum StoryType {
  CHAT = 'CHAT',
  SHORT = 'SHORT',
  NOVEL = 'NOVEL',
  COMIC = 'COMIC'
}

// Enum cho trạng thái truyện
export enum StoryStatus {
  ONGOING = 'ONGOING',
  COMPLETED = 'COMPLETED',
  HIATUS = 'HIATUS'
}

// Enum cho thể loại
export enum Genre {
  ROMANCE = 'ROMANCE',
  ACTION = 'ACTION',
  FANTASY = 'FANTASY',
  DRAMA = 'DRAMA',
  COMEDY = 'COMEDY',
  HORROR = 'HORROR',
  MYSTERY = 'MYSTERY',
  HISTORICAL = 'HISTORICAL',
  SCIFI = 'SCIFI',
  SLICE_OF_LIFE = 'SLICE_OF_LIFE'
}

// Interface chính cho Story
export interface Story {
  id: string;
  title: string;
  subtitle?: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  thumbnail: string;
  coverImage?: string;
  description: string;
  type: StoryType;
  status: StoryStatus;
  genres: Genre[];
  rating: number;
  totalViews: number;
  totalLikes: number;
  totalChapters: number;
  publishedYear: number;
  lastUpdated: Date | string;
  tags: string[];
  isFeatured?: boolean;
  isPremium?: boolean;
}

// Interface cho Chapter
export interface Chapter {
  id: string;
  storyId: string;
  chapterNumber: number;
  title: string;
  content: string;
  publishedAt: Date | string;
  views: number;
  isPremium: boolean;
}

// Interface cho Section (các phân mục như "Truyện Chat", "Truyện Ngắn")
export interface StorySection {
  id: string;
  title: string;
  description?: string;
  type: 'carousel' | 'grid' | 'list';
  filterBy?: {
    type?: StoryType;
    genres?: Genre[];
    status?: StoryStatus;
    isFeatured?: boolean;
  };
  sortBy?: 'views' | 'rating' | 'updated' | 'likes';
  limit?: number;
}

// Interface cho API Response (chuẩn REST API)
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Interface cho User
export interface User {
  id: string;
  username: string;
  email: string;
  displayName: string;
  avatar?: string;
  role: 'READER' | 'AUTHOR' | 'ADMIN';
  joinedAt: Date | string;
}

// Helper types
export type StoryCardData = Pick<Story, 
  'id' | 'title' | 'author' | 'thumbnail' | 'rating' | 'totalViews' | 'type' | 'status' | 'genres'
>;

export type StoryListItem = Pick<Story,
  'id' | 'title' | 'author' | 'thumbnail' | 'rating' | 'totalChapters' | 'lastUpdated'
>;
