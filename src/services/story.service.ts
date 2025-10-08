/**
 * Mock Data Service
 * Mô phỏng API calls - dễ dàng thay thế bằng real API sau này
 */

import { Story, StoryType, StoryStatus, Genre, StoryCardData } from '@/types/story.types';
import { getThumbnailUrl } from '@/config/assets.config';

// Mock data - Truyện Chat
const chatStories: Story[] = [
  {
    id: 'chat-001',
    title: 'Crush Nhắn Tin Cho Tôi',
    subtitle: 'Mỗi tin nhắn là một rung động',
    author: {
      id: 'author-001',
      name: 'Tiểu My',
      avatar: '/avatars/author-001.jpg'
    },
    thumbnail: getThumbnailUrl('1.png'),
    description: 'Câu chuyện tình yêu học trò ngọt ngào qua từng tin nhắn. Liệu tôi có đủ can đảm để tỏ tình với crush qua điện thoại?',
    type: StoryType.CHAT,
    status: StoryStatus.ONGOING,
    genres: [Genre.ROMANCE, Genre.SLICE_OF_LIFE],
    rating: 9.1,
    totalViews: 125000,
    totalLikes: 8500,
    totalChapters: 45,
    publishedYear: 2025,
    lastUpdated: '2025-10-05',
    tags: ['Học đường', 'Ngọt ngào', 'Tin nhắn', 'First Love'],
    isFeatured: true,
    isPremium: false
  },
  {
    id: 'chat-002',
    title: 'Group Chat Bí Mật',
    author: {
      id: 'author-002',
      name: 'Kim Cương'
    },
    thumbnail: getThumbnailUrl('2.png'),
    description: 'Một group chat với những bí mật không ngờ. 5 người bạn, 5 cuộc đời, 1 câu chuyện rối rắm.',
    type: StoryType.CHAT,
    status: StoryStatus.COMPLETED,
    genres: [Genre.MYSTERY, Genre.DRAMA],
    rating: 8.7,
    totalViews: 98000,
    totalLikes: 6200,
    totalChapters: 60,
    publishedYear: 2024,
    lastUpdated: '2024-12-20',
    tags: ['Bạn bè', 'Bí mật', 'Plot twist'],
    isFeatured: true,
    isPremium: false
  },
  {
    id: 'chat-003',
    title: 'Nhầm Số, Đúng Người',
    author: {
      id: 'author-003',
      name: 'Hạ Tinh'
    },
    thumbnail: getThumbnailUrl('3.png'),
    description: 'Nhắn nhầm tin cho người lạ, ai ngờ lại là duyên trời định. Một mối tình bắt đầu từ tin nhắn sai số.',
    type: StoryType.CHAT,
    status: StoryStatus.ONGOING,
    genres: [Genre.ROMANCE, Genre.COMEDY],
    rating: 9.3,
    totalViews: 156000,
    totalLikes: 12000,
    totalChapters: 38,
    publishedYear: 2025,
    lastUpdated: '2025-10-07',
    tags: ['Duyên số', 'Hài hước', 'Ngọt ngào'],
    isFeatured: true,
    isPremium: false
  },
  {
    id: 'chat-004',
    title: 'Ex Nhắn Tin Vào Đêm Khuya',
    author: {
      id: 'author-004',
      name: 'Mộc Lan'
    },
    thumbnail: getThumbnailUrl('4.png'),
    description: 'Sau 2 năm chia tay, người cũ bất ngờ nhắn tin. Quay lại hay tiếp tục? Trái tim tôi dao động.',
    type: StoryType.CHAT,
    status: StoryStatus.ONGOING,
    genres: [Genre.ROMANCE, Genre.DRAMA],
    rating: 8.9,
    totalViews: 87000,
    totalLikes: 5800,
    totalChapters: 28,
    publishedYear: 2025,
    lastUpdated: '2025-10-06',
    tags: ['Tình cũ', 'Xúc động', 'Trưởng thành'],
    isFeatured: false,
    isPremium: false
  },
  {
    id: 'chat-005',
    title: 'Chat Với Người Lạ',
    author: {
      id: 'author-013',
      name: 'Bạch Dương'
    },
    thumbnail: getThumbnailUrl('13.png'),
    description: 'Ứng dụng chat ẩn danh, những câu chuyện không tên. Ai cũng có bí mật riêng của mình.',
    type: StoryType.CHAT,
    status: StoryStatus.ONGOING,
    genres: [Genre.MYSTERY, Genre.DRAMA],
    rating: 8.5,
    totalViews: 76000,
    totalLikes: 4900,
    totalChapters: 35,
    publishedYear: 2025,
    lastUpdated: '2025-10-05',
    tags: ['Ẩn danh', 'Bí mật', 'Kết nối'],
    isFeatured: false,
    isPremium: false
  },
  {
    id: 'chat-006',
    title: 'Nhóm Lớp 12A1',
    author: {
      id: 'author-014',
      name: 'Thanh Xuân'
    },
    thumbnail: getThumbnailUrl('14.png'),
    description: 'Group chat của lớp 12A1 qua 10 năm. Từ học trò đến người lớn, những câu chuyện đời thường.',
    type: StoryType.CHAT,
    status: StoryStatus.ONGOING,
    genres: [Genre.SLICE_OF_LIFE, Genre.COMEDY],
    rating: 9.0,
    totalViews: 112000,
    totalLikes: 8200,
    totalChapters: 52,
    publishedYear: 2024,
    lastUpdated: '2025-10-03',
    tags: ['Học đường', 'Bạn bè', 'Tuổi trẻ'],
    isFeatured: true,
    isPremium: false
  }
];

// Mock data - Truyện Ngắn
const shortStories: Story[] = [
  {
    id: 'short-001',
    title: 'Nắng Chiều Tàn',
    author: {
      id: 'author-005',
      name: 'Thu Vọng'
    },
    thumbnail: getThumbnailUrl('5.png'),
    description: 'Câu chuyện về người phụ nữ già nhặt ve chai và cậu bé mồ côi. Tình người trong khắc nghiệt cuộc đời.',
    type: StoryType.SHORT,
    status: StoryStatus.COMPLETED,
    genres: [Genre.DRAMA, Genre.SLICE_OF_LIFE],
    rating: 9.5,
    totalViews: 234000,
    totalLikes: 18500,
    totalChapters: 8,
    publishedYear: 2024,
    lastUpdated: '2024-11-15',
    tags: ['Xúc động', 'Tình người', 'Cuộc sống'],
    isFeatured: true,
    isPremium: false
  },
  {
    id: 'short-002',
    title: 'Ly Cà Phê Cuối Cùng',
    author: {
      id: 'author-006',
      name: 'Cafe Đen'
    },
    thumbnail: getThumbnailUrl('6.png'),
    description: 'Mỗi ly cà phê là một câu chuyện. Quán nhỏ cuối phố, những duyên tình và chia lý.',
    type: StoryType.SHORT,
    status: StoryStatus.COMPLETED,
    genres: [Genre.ROMANCE, Genre.SLICE_OF_LIFE],
    rating: 8.8,
    totalViews: 145000,
    totalLikes: 9800,
    totalChapters: 12,
    publishedYear: 2025,
    lastUpdated: '2025-09-20',
    tags: ['Cà phê', 'Tình yêu', 'Đời thường'],
    isFeatured: true,
    isPremium: false
  },
  {
    id: 'short-003',
    title: 'Chuyến Tàu Về Quê',
    author: {
      id: 'author-007',
      name: 'Phương Nam'
    },
    thumbnail: getThumbnailUrl('7.png'),
    description: 'Hành trình về quê đón Tết, gặp gỡ những con người và câu chuyện bất ngờ trên chuyến tàu.',
    type: StoryType.SHORT,
    status: StoryStatus.COMPLETED,
    genres: [Genre.SLICE_OF_LIFE, Genre.COMEDY],
    rating: 9.0,
    totalViews: 178000,
    totalLikes: 11200,
    totalChapters: 10,
    publishedYear: 2025,
    lastUpdated: '2025-02-10',
    tags: ['Tết', 'Quê hương', 'Gia đình'],
    isFeatured: true,
    isPremium: false
  },
  {
    id: 'short-004',
    title: 'Thư Gửi Chính Mình',
    author: {
      id: 'author-008',
      name: 'Tâm Linh'
    },
    thumbnail: getThumbnailUrl('8.png'),
    description: 'Những lá thư tôi viết cho chính mình trong 10 năm. Về trưởng thành, về tình yêu, về cuộc đời.',
    type: StoryType.SHORT,
    status: StoryStatus.COMPLETED,
    genres: [Genre.DRAMA],
    rating: 9.2,
    totalViews: 201000,
    totalLikes: 15600,
    totalChapters: 15,
    publishedYear: 2024,
    lastUpdated: '2024-12-30',
    tags: ['Tự sự', 'Trưởng thành', 'Suy ngẫm'],
    isFeatured: true,
    isPremium: false
  },
  {
    id: 'short-005',
    title: 'Người Đàn Ông Bán Bánh Mì',
    author: {
      id: 'author-015',
      name: 'Minh Đức'
    },
    thumbnail: getThumbnailUrl('15.png'),
    description: 'Góc phố nhỏ, chiếc xe bánh mì cũ kỹ. Mỗi ổ bánh là một câu chuyện về cuộc sống.',
    type: StoryType.SHORT,
    status: StoryStatus.COMPLETED,
    genres: [Genre.SLICE_OF_LIFE],
    rating: 8.6,
    totalViews: 98000,
    totalLikes: 6700,
    totalChapters: 6,
    publishedYear: 2025,
    lastUpdated: '2025-08-10',
    tags: ['Đời thường', 'Tình người', 'Gia đình'],
    isFeatured: false,
    isPremium: false
  },
  {
    id: 'short-006',
    title: 'Mưa Rơi Trên Phố Cũ',
    author: {
      id: 'author-016',
      name: 'Thu Hà'
    },
    thumbnail: getThumbnailUrl('16.png'),
    description: 'Những cơn mưa tháng mười, phố cũ vắng người. Ký ức về một thời đã xa.',
    type: StoryType.SHORT,
    status: StoryStatus.COMPLETED,
    genres: [Genre.ROMANCE, Genre.DRAMA],
    rating: 9.1,
    totalViews: 167000,
    totalLikes: 12400,
    totalChapters: 9,
    publishedYear: 2024,
    lastUpdated: '2024-10-25',
    tags: ['Lãng mạn', 'Ký ức', 'Hoài niệm'],
    isFeatured: true,
    isPremium: false
  }
];

// Mock data - Có Thể Bạn Sẽ Thích (based on algorithm)
const recommendedStories: Story[] = [
  {
    id: 'rec-001',
    title: 'Anh Là Của Em',
    author: {
      id: 'author-009',
      name: 'Ngọc Ánh'
    },
    thumbnail: getThumbnailUrl('9.png'),
    description: 'Từ ghét đến yêu, từ xa cách đến gần nhau. Câu chuyện tình yêu đầy thử thách của cặp đôi trái dấu.',
    type: StoryType.NOVEL,
    status: StoryStatus.ONGOING,
    genres: [Genre.ROMANCE, Genre.DRAMA],
    rating: 9.4,
    totalViews: 489000,
    totalLikes: 35000,
    totalChapters: 156,
    publishedYear: 2024,
    lastUpdated: '2025-10-08',
    tags: ['Tổng tài', 'Ngọt ngào', 'Sủng'],
    isFeatured: true,
    isPremium: true
  },
  {
    id: 'rec-002',
    title: 'Ma Cà Rồng Học Đường',
    author: {
      id: 'author-010',
      name: 'Đêm Trăng'
    },
    thumbnail: getThumbnailUrl('10.png'),
    description: 'Học viện ma cà rồng bí mật ẩn sau ngôi trường người thường. Tôi vô tình phát hiện ra sự thật.',
    type: StoryType.NOVEL,
    status: StoryStatus.ONGOING,
    genres: [Genre.FANTASY, Genre.ROMANCE],
    rating: 8.6,
    totalViews: 312000,
    totalLikes: 21000,
    totalChapters: 89,
    publishedYear: 2025,
    lastUpdated: '2025-10-07',
    tags: ['Fantasy', 'Học đường', 'Ma cà rồng'],
    isFeatured: true,
    isPremium: false
  },
  {
    id: 'rec-003',
    title: 'Hệ Thống Làm Giàu',
    author: {
      id: 'author-011',
      name: 'Kim Tiền'
    },
    thumbnail: getThumbnailUrl('11.png'),
    description: 'Tôi nhận được hệ thống làm giàu thần kỳ. Nhiệm vụ hoàn thành, tiền về túi. Cuộc đời đổi thay!',
    type: StoryType.NOVEL,
    status: StoryStatus.ONGOING,
    genres: [Genre.FANTASY, Genre.COMEDY],
    rating: 8.3,
    totalViews: 267000,
    totalLikes: 16800,
    totalChapters: 120,
    publishedYear: 2025,
    lastUpdated: '2025-10-08',
    tags: ['Hệ thống', 'Làm giàu', 'Hài hước'],
    isFeatured: false,
    isPremium: false
  },
  {
    id: 'rec-004',
    title: 'Trọng Sinh Báo Thù',
    author: {
      id: 'author-012',
      name: 'Phượng Hoàng'
    },
    thumbnail: getThumbnailUrl('12.png'),
    description: 'Chết oan ức, được trọng sinh về quá khứ. Đời này, ta sẽ không để bất kỳ ai hại mình nữa!',
    type: StoryType.NOVEL,
    status: StoryStatus.COMPLETED,
    genres: [Genre.DRAMA, Genre.ROMANCE],
    rating: 9.1,
    totalViews: 423000,
    totalLikes: 28900,
    totalChapters: 200,
    publishedYear: 2024,
    lastUpdated: '2025-05-30',
    tags: ['Trọng sinh', 'Báo thù', 'Nữ cường'],
    isFeatured: true,
    isPremium: true
  },
  {
    id: 'rec-005',
    title: 'Võ Lâm Kiếm Hiệp',
    author: {
      id: 'author-017',
      name: 'Kim Dung'
    },
    thumbnail: getThumbnailUrl('17.png'),
    description: 'Giang hồ máu lửa, anh hùng hào kiệt. Kiếm hiệp giang hồ, nghĩa khí thiên thu.',
    type: StoryType.NOVEL,
    status: StoryStatus.ONGOING,
    genres: [Genre.ACTION, Genre.HISTORICAL],
    rating: 8.9,
    totalViews: 356000,
    totalLikes: 24500,
    totalChapters: 145,
    publishedYear: 2024,
    lastUpdated: '2025-10-06',
    tags: ['Võ hiệp', 'Giang hồ', 'Kiếm hiệp'],
    isFeatured: false,
    isPremium: false
  },
  {
    id: 'rec-006',
    title: 'Xuyên Không Thành Phản Diện',
    author: {
      id: 'author-018',
      name: 'Linh Tiêu'
    },
    thumbnail: getThumbnailUrl('18.png'),
    description: 'Xuyên vào tiểu thuyết thành phản diện, ta quyết tâm đổi vận mệnh!',
    type: StoryType.NOVEL,
    status: StoryStatus.ONGOING,
    genres: [Genre.FANTASY, Genre.COMEDY],
    rating: 8.7,
    totalViews: 289000,
    totalLikes: 19200,
    totalChapters: 98,
    publishedYear: 2025,
    lastUpdated: '2025-10-08',
    tags: ['Xuyên không', 'Phản diện', 'Đổi vận'],
    isFeatured: true,
    isPremium: true
  },
  {
    id: 'rec-007',
    title: 'Học Viện Siêu Năng Lực',
    author: {
      id: 'author-019',
      name: 'Nguyệt Quang'
    },
    thumbnail: getThumbnailUrl('19.png'),
    description: 'Thế giới nơi siêu năng lực là hiện thực. Tôi muốn trở thành hero mạnh nhất!',
    type: StoryType.NOVEL,
    status: StoryStatus.ONGOING,
    genres: [Genre.ACTION, Genre.FANTASY],
    rating: 9.0,
    totalViews: 445000,
    totalLikes: 31200,
    totalChapters: 112,
    publishedYear: 2024,
    lastUpdated: '2025-10-07',
    tags: ['Siêu năng lực', 'Học đường', 'Hero'],
    isFeatured: true,
    isPremium: false
  },
  {
    id: 'rec-008',
    title: 'Đế Vương Trở Lại',
    author: {
      id: 'author-020',
      name: 'Thiên Hạ'
    },
    thumbnail: getThumbnailUrl('20.png'),
    description: 'Kiếp trước thất bại, kiếp này ta sẽ đứng trên đỉnh cao quyền lực!',
    type: StoryType.NOVEL,
    status: StoryStatus.COMPLETED,
    genres: [Genre.FANTASY, Genre.ACTION],
    rating: 9.3,
    totalViews: 567000,
    totalLikes: 42000,
    totalChapters: 250,
    publishedYear: 2024,
    lastUpdated: '2025-07-15',
    tags: ['Đế vương', 'Quyền lực', 'Tu tiên'],
    isFeatured: true,
    isPremium: true
  }
];

/**
 * Mock API Service
 * Simulate API calls với delay để giống real API
 */
export class StoryService {
  // Simulate network delay
  private static delay(ms: number = 300): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // GET /api/stories/chat
  static async getChatStories(limit?: number, page: number = 1): Promise<Story[]> {
    await this.delay();
    if (!limit) return chatStories;
    const start = (page - 1) * limit;
    const end = start + limit;
    return chatStories.slice(start, end);
  }

  // GET /api/stories/chat/count
  static async getChatStoriesCount(): Promise<number> {
    await this.delay();
    return chatStories.length;
  }

  // GET /api/stories/short
  static async getShortStories(limit?: number, page: number = 1): Promise<Story[]> {
    await this.delay();
    if (!limit) return shortStories;
    const start = (page - 1) * limit;
    const end = start + limit;
    return shortStories.slice(start, end);
  }

  // GET /api/stories/short/count
  static async getShortStoriesCount(): Promise<number> {
    await this.delay();
    return shortStories.length;
  }

  // GET /api/stories/recommended
  static async getRecommendedStories(limit?: number, page: number = 1): Promise<Story[]> {
    await this.delay();
    if (!limit) return recommendedStories;
    const start = (page - 1) * limit;
    const end = start + limit;
    return recommendedStories.slice(start, end);
  }

  // GET /api/stories/recommended/count
  static async getRecommendedStoriesCount(): Promise<number> {
    await this.delay();
    return recommendedStories.length;
  }

  // GET /api/stories/:id
  static async getStoryById(id: string): Promise<Story | null> {
    await this.delay();
    const allStories = [...chatStories, ...shortStories, ...recommendedStories];
    return allStories.find(story => story.id === id) || null;
  }

  // GET /api/stories/featured
  static async getFeaturedStories(limit?: number): Promise<Story[]> {
    await this.delay();
    const allStories = [...chatStories, ...shortStories, ...recommendedStories];
    const featured = allStories.filter(story => story.isFeatured);
    return limit ? featured.slice(0, limit) : featured;
  }

  // Admin: GET all stories for management
  static async getAllStories(): Promise<Story[]> {
    await this.delay();
    return [...chatStories, ...shortStories, ...recommendedStories];
  }

  // Admin: Update story (future implementation)
  static async updateStory(id: string, updates: Partial<Story>): Promise<Story | null> {
    await this.delay();
    // This will be implemented with real API
    console.log('Update story:', id, updates);
    return null;
  }

  // Admin: Delete story (future implementation)
  static async deleteStory(id: string): Promise<boolean> {
    await this.delay();
    // This will be implemented with real API
    console.log('Delete story:', id);
    return false;
  }
}

// Helper function để format số lượt xem
export const formatViews = (views: number): string => {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)}M`;
  }
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`;
  }
  return views.toString();
};

// Helper function để format ngày cập nhật
export const formatLastUpdated = (date: string | Date): string => {
  const now = new Date();
  const updated = new Date(date);
  const diffTime = Math.abs(now.getTime() - updated.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Hôm nay';
  if (diffDays === 1) return 'Hôm qua';
  if (diffDays < 7) return `${diffDays} ngày trước`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} tuần trước`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} tháng trước`;
  return `${Math.floor(diffDays / 365)} năm trước`;
};

// Status labels
export const statusLabels: Record<StoryStatus, string> = {
  [StoryStatus.ONGOING]: 'Còn tiếp',
  [StoryStatus.COMPLETED]: 'Đã Full',
  [StoryStatus.HIATUS]: 'Tạm dừng'
};

// Type labels
export const typeLabels: Record<StoryType, string> = {
  [StoryType.CHAT]: 'Truyện Chat',
  [StoryType.SHORT]: 'Truyện Ngắn',
  [StoryType.NOVEL]: 'Tiểu Thuyết',
  [StoryType.COMIC]: 'Truyện Tranh'
};

// Genre labels
export const genreLabels: Record<Genre, string> = {
  [Genre.ROMANCE]: 'Lãng Mạn',
  [Genre.ACTION]: 'Hành Động',
  [Genre.FANTASY]: 'Huyền Huyễn',
  [Genre.DRAMA]: 'Drama',
  [Genre.COMEDY]: 'Hài Hước',
  [Genre.HORROR]: 'Kinh Dị',
  [Genre.MYSTERY]: 'Bí Ẩn',
  [Genre.HISTORICAL]: 'Cổ Trang',
  [Genre.SCIFI]: 'Khoa Học',
  [Genre.SLICE_OF_LIFE]: 'Đời Thường'
};
