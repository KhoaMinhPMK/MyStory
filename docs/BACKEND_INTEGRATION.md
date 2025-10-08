# Backend Integration Guide

## Data Structure & API Endpoints

### Base API URL
```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
```

---

## API Endpoints

### Stories

#### GET /api/stories/chat
Lấy danh sách truyện chat
```typescript
// Request
GET /api/stories/chat?limit=4&page=1

// Response
{
  "success": true,
  "data": Story[],
  "pagination": {
    "page": 1,
    "limit": 4,
    "total": 50,
    "totalPages": 13
  }
}
```

#### GET /api/stories/short
Lấy danh sách truyện ngắn
```typescript
GET /api/stories/short?limit=4&page=1
```

#### GET /api/stories/recommended
Lấy danh sách gợi ý cho user
```typescript
GET /api/stories/recommended?limit=4&userId=xxx
```

#### GET /api/stories/:id
Lấy chi tiết 1 truyện
```typescript
GET /api/stories/story-001

// Response
{
  "success": true,
  "data": {
    "id": "story-001",
    "title": "Tên truyện",
    // ... full Story object
  }
}
```

#### GET /api/stories/featured
Lấy truyện nổi bật
```typescript
GET /api/stories/featured?limit=4
```

---

## Data Models

### Story Model
```typescript
{
  id: string;                    // UUID hoặc ObjectId
  title: string;                 // Tiêu đề truyện
  subtitle?: string;             // Phụ đề (optional)
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  thumbnail: string;             // URL ảnh thumbnail (600x800px)
  coverImage?: string;           // URL ảnh cover full (1920x1080px)
  description: string;           // Mô tả truyện
  type: 'CHAT' | 'SHORT' | 'NOVEL' | 'COMIC';
  status: 'ONGOING' | 'COMPLETED' | 'HIATUS';
  genres: string[];              // ['ROMANCE', 'ACTION', etc.]
  rating: number;                // 0-10
  totalViews: number;            // Số lượt xem
  totalLikes: number;            // Số lượt thích
  totalChapters: number;         // Tổng số chương
  publishedYear: number;         // Năm xuất bản
  lastUpdated: string;           // ISO date string
  tags: string[];                // Tags tự do
  isFeatured?: boolean;          // Truyện nổi bật
  isPremium?: boolean;           // Truyện VIP
}
```

### Chapter Model
```typescript
{
  id: string;
  storyId: string;               // Foreign key to Story
  chapterNumber: number;         // Số thứ tự chương
  title: string;                 // Tiêu đề chương
  content: string;               // Nội dung (HTML or Markdown)
  publishedAt: string;           // ISO date
  views: number;
  isPremium: boolean;
}
```

### User Model
```typescript
{
  id: string;
  username: string;
  email: string;
  displayName: string;
  avatar?: string;
  role: 'READER' | 'AUTHOR' | 'ADMIN';
  joinedAt: string;
}
```

---

## File Structure cho Backend Integration

### Services Layer
```
src/services/
├── story.service.ts       # Story API calls (DONE - Mock data)
├── chapter.service.ts     # Chapter API calls (TODO)
├── user.service.ts        # User API calls (TODO)
└── api.service.ts         # Base API utilities (TODO)
```

### Example: Replace Mock với Real API

**Current (Mock):**
```typescript
// src/services/story.service.ts
static async getChatStories(limit?: number): Promise<Story[]> {
  await this.delay();
  return limit ? chatStories.slice(0, limit) : chatStories;
}
```

**Future (Real API):**
```typescript
// src/services/story.service.ts
import { apiClient } from './api.service';

static async getChatStories(limit: number = 10, page: number = 1): Promise<ApiResponse<Story[]>> {
  const response = await apiClient.get('/stories/chat', {
    params: { limit, page }
  });
  return response.data;
}
```

---

## API Client Setup (TODO)

### Create API Service
```typescript
// src/services/api.service.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export { apiClient };
```

---

## Environment Variables

### .env.local
```bash
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_CDN_URL=https://cdn.mystory.com

# Authentication (nếu cần)
NEXT_PUBLIC_AUTH_DOMAIN=auth.mystory.com
```

---

## Database Schema (Reference)

### Stories Table
```sql
CREATE TABLE stories (
  id VARCHAR(36) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subtitle VARCHAR(255),
  author_id VARCHAR(36) NOT NULL,
  thumbnail VARCHAR(512) NOT NULL,
  cover_image VARCHAR(512),
  description TEXT,
  type ENUM('CHAT', 'SHORT', 'NOVEL', 'COMIC') NOT NULL,
  status ENUM('ONGOING', 'COMPLETED', 'HIATUS') NOT NULL,
  rating DECIMAL(3,1) DEFAULT 0,
  total_views INT DEFAULT 0,
  total_likes INT DEFAULT 0,
  total_chapters INT DEFAULT 0,
  published_year INT,
  is_featured BOOLEAN DEFAULT FALSE,
  is_premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_type (type),
  INDEX idx_status (status),
  INDEX idx_featured (is_featured),
  FOREIGN KEY (author_id) REFERENCES users(id)
);
```

### Genres Junction Table
```sql
CREATE TABLE story_genres (
  story_id VARCHAR(36),
  genre ENUM('ROMANCE', 'ACTION', 'FANTASY', 'DRAMA', 'COMEDY', 'HORROR', 'MYSTERY', 'HISTORICAL', 'SCIFI', 'SLICE_OF_LIFE'),
  PRIMARY KEY (story_id, genre),
  FOREIGN KEY (story_id) REFERENCES stories(id) ON DELETE CASCADE
);
```

### Chapters Table
```sql
CREATE TABLE chapters (
  id VARCHAR(36) PRIMARY KEY,
  story_id VARCHAR(36) NOT NULL,
  chapter_number INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  content LONGTEXT NOT NULL,
  views INT DEFAULT 0,
  is_premium BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (story_id) REFERENCES stories(id) ON DELETE CASCADE,
  UNIQUE KEY unique_chapter (story_id, chapter_number)
);
```

---

## Migration Steps

### Phase 1: Setup API Client ✅
1. ✅ Create types (story.types.ts)
2. ✅ Create mock service (story.service.ts)
3. ✅ Create UI components
4. TODO: Create api.service.ts
5. TODO: Setup environment variables

### Phase 2: Replace Mock Data 🔄
1. TODO: Implement real API calls in story.service.ts
2. TODO: Add error handling
3. TODO: Add loading states
4. TODO: Add pagination support

### Phase 3: Authentication 📋
1. TODO: Add auth service
2. TODO: Implement login/register
3. TODO: Add protected routes
4. TODO: User profile management

### Phase 4: Advanced Features 📋
1. TODO: Search functionality
2. TODO: Filtering & sorting
3. TODO: User reading history
4. TODO: Bookmarks & favorites
5. TODO: Comments system

---

## Testing

### Unit Tests (TODO)
```typescript
// __tests__/services/story.service.test.ts
describe('StoryService', () => {
  it('should fetch chat stories', async () => {
    const stories = await StoryService.getChatStories(4);
    expect(stories).toHaveLength(4);
    expect(stories[0].type).toBe(StoryType.CHAT);
  });
});
```

### Integration Tests (TODO)
```typescript
// __tests__/api/stories.test.ts
describe('Stories API', () => {
  it('GET /api/stories/chat returns stories', async () => {
    const response = await request(app).get('/api/stories/chat?limit=4');
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
```

---

**Last Updated:** 08/10/2025
**Status:** Mock data ready, awaiting backend implementation
