# Hero Section - Admin Management Guide

## Tổng quan

Hero Section là khu vực banner chính trên trang chủ, hiển thị các truyện nổi bật dưới dạng slider tự động. Phần này được thiết kế để dễ dàng quản lý từ admin panel.

## Cấu trúc dữ liệu

### HeroSlide Interface

```typescript
interface HeroSlide {
  id: string;                  // Unique identifier
  storyId: string;            // Link to story in database
  title: string;              // Story title (max 100 chars)
  author: string;             // Author name
  description: string;        // Story description (max 300 chars)
  background: string;         // Background image URL
  backgroundGradient: string; // Tailwind gradient classes
  ctaText: string;           // Call-to-action button text
  ctaLink: string;           // Link when clicking CTA
}
```

### Hero Settings

```typescript
HERO_SETTINGS = {
  autoPlayEnabled: true,      // Enable/disable auto-slide
  autoPlayInterval: 5000,     // Slide interval (milliseconds)
  showNavigationArrows: true, // Show left/right arrows
  showPagination: true,       // Show slide indicators
  transitionDuration: 500,    // Transition animation duration
  maxSlides: 10,             // Maximum slides allowed
}
```

## File cấu hình

**Location:** `src/config/hero.config.ts`

File này chứa:
- Danh sách các slides (`HERO_SLIDES`)
- Cài đặt chung (`HERO_SETTINGS`)
- Helper functions cho admin panel
- Validation logic

## Hướng dẫn quản lý Hero Slides

### 1. Thêm slide mới

```typescript
// Trong admin panel - Future implementation
await heroAdminHelpers.addHeroSlide({
  storyId: 'chat-001',
  title: 'Crush Nhắn Tin Cho Tôi',
  author: 'Tiểu My',
  description: 'Câu chuyện tình yêu học trò...',
  background: getBackgroundUrl('hero-1.jpg'),
  backgroundGradient: 'from-[#a8ddfd]/30 via-transparent to-transparent',
  ctaText: 'Đọc ngay',
  ctaLink: '/story/chat-001'
});
```

### 2. Cập nhật slide

```typescript
await heroAdminHelpers.updateHeroSlide('hero-001', {
  title: 'Tên mới',
  description: 'Mô tả mới'
});
```

### 3. Xóa slide

```typescript
await heroAdminHelpers.deleteHeroSlide('hero-001');
```

### 4. Sắp xếp lại thứ tự

```typescript
await heroAdminHelpers.reorderHeroSlides([
  'hero-003',
  'hero-001', 
  'hero-002',
  'hero-004'
]);
```

## Yêu cầu ảnh nền

### Kích thước

- **Width:** 1920px (minimum)
- **Height:** 1080px (minimum)
- **Aspect Ratio:** 16:9
- **Responsive:** Ảnh sẽ tự động scale phù hợp với màn hình

### Định dạng

- **Preferred:** JPEG, WebP
- **Max Size:** 5MB
- **Quality:** 85-90%
- **Optimization:** Nên nén ảnh trước khi upload

### Nội dung ảnh

- Ảnh nên có không gian trống bên trái để hiển thị text
- Tránh ảnh quá tối hoặc quá sáng
- Nên có màu sắc phù hợp với theme pastel

### Upload ảnh

```typescript
// Upload hero background
const file = document.querySelector('input[type="file"]').files[0];
const imageUrl = await heroAdminHelpers.uploadHeroBackground(file);

// Use the returned URL
slide.background = imageUrl;
```

## Background Gradient

Gradient overlay giúp text dễ đọc và tạo hiệu ứng pastel:

### Màu sắc có sẵn

```typescript
// Xanh dương nhạt
'from-[#a8ddfd]/30 via-transparent to-transparent'

// Tím nhạt  
'from-[#d6c0fe]/20 via-transparent to-transparent'

// Hồng nhạt
'from-[#f3c9f9]/25 via-transparent to-transparent'

// Xanh tím
'from-[#a8b1fc]/30 via-transparent to-transparent'
```

### Custom gradient

Có thể tạo gradient mới với format:
```
from-[#HEXCOLOR]/opacity via-transparent to-transparent
```

Opacity range: 0-100 (recommend: 20-30 để không che phủ ảnh quá nhiều)

## Validation Rules

Khi thêm/sửa slide, hệ thống sẽ validate:

1. **Title**
   - Required
   - Max 100 characters
   - Không được để trống

2. **Author**
   - Required
   - Max 50 characters

3. **Description**
   - Required
   - Max 300 characters
   - Nên dùng 2-3 câu ngắn gọn

4. **Story ID**
   - Required
   - Phải tồn tại trong database

5. **Background**
   - Required
   - Must be valid image URL
   - Image must exist and be accessible

6. **CTA Text**
   - Default: "Đọc ngay"
   - Max 20 characters

7. **CTA Link**
   - Required
   - Must be valid URL or path

## Admin Panel Features (Planned)

### Slide Manager Interface

```
┌──────────────────────────────────────────────┐
│ Hero Section Management                       │
├──────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────┐ │
│ │ [+] Add New Slide                       │ │
│ └─────────────────────────────────────────┘ │
│                                              │
│ Active Slides (4/10)                         │
│ ┌─────────────────────────────────────────┐ │
│ │ 1. Crush Nhắn Tin Cho Tôi              ↕│ │
│ │    [Edit] [Delete] [Preview]            │ │
│ ├─────────────────────────────────────────┤ │
│ │ 2. Nhầm Số, Đúng Người                 ↕│ │
│ │    [Edit] [Delete] [Preview]            │ │
│ ├─────────────────────────────────────────┤ │
│ │ 3. Trọng Sinh Báo Thù                  ↕│ │
│ │    [Edit] [Delete] [Preview]            │ │
│ ├─────────────────────────────────────────┤ │
│ │ 4. Mưa Rơi Trên Phố Cũ                 ↕│ │
│ │    [Edit] [Delete] [Preview]            │ │
│ └─────────────────────────────────────────┘ │
└──────────────────────────────────────────────┘
```

### Slide Editor Form

```
┌──────────────────────────────────────────────┐
│ Edit Hero Slide                               │
├──────────────────────────────────────────────┤
│ Story Selection *                             │
│ [Dropdown: Chọn truyện từ database]          │
│                                              │
│ Title *                                      │
│ [Input: Auto-fill from selected story]      │
│                                              │
│ Author *                                     │
│ [Input: Auto-fill from selected story]      │
│                                              │
│ Description *                                │
│ [Textarea: 0/300 characters]                 │
│                                              │
│ Background Image *                           │
│ [File Upload] [Current: hero-1.jpg]          │
│ Preview: [                                   │
│           ░░░░░░░░░░░░░░░░░░░                │
│           ░░░░ IMAGE ░░░░░░░░                │
│           ░░░░░░░░░░░░░░░░░░░                │
│         ]                                    │
│                                              │
│ Gradient Overlay                             │
│ [Select: Xanh dương nhạt ▼]                 │
│                                              │
│ CTA Button Text                              │
│ [Input: Đọc ngay]                            │
│                                              │
│ CTA Link                                     │
│ [Input: Auto-fill from story]                │
│                                              │
│ [Cancel] [Save]                              │
└──────────────────────────────────────────────┘
```

### Settings Panel

```
┌──────────────────────────────────────────────┐
│ Hero Section Settings                         │
├──────────────────────────────────────────────┤
│ Auto-play                                    │
│ [✓] Enable auto-slide                        │
│                                              │
│ Auto-play Interval                           │
│ [5000] milliseconds (5 seconds)              │
│                                              │
│ Navigation                                   │
│ [✓] Show navigation arrows                   │
│ [✓] Show slide indicators                    │
│                                              │
│ Animation                                    │
│ Transition Duration: [500] ms                │
│                                              │
│ Limits                                       │
│ Max Slides: [10]                             │
│                                              │
│ [Reset to Default] [Save Settings]           │
└──────────────────────────────────────────────┘
```

## API Endpoints (Future)

### GET /api/admin/hero-slides
Lấy danh sách tất cả slides

**Response:**
```json
{
  "slides": [
    {
      "id": "hero-001",
      "storyId": "chat-001",
      "title": "Crush Nhắn Tin Cho Tôi",
      "author": "Tiểu My",
      "description": "...",
      "background": "https://cdn.mystory.com/hero-1.jpg",
      "backgroundGradient": "from-[#a8ddfd]/30...",
      "ctaText": "Đọc ngay",
      "ctaLink": "/story/chat-001",
      "order": 1
    }
  ]
}
```

### POST /api/admin/hero-slides
Thêm slide mới

**Request:**
```json
{
  "storyId": "chat-001",
  "title": "...",
  "author": "...",
  "description": "...",
  "background": "...",
  "backgroundGradient": "...",
  "ctaText": "...",
  "ctaLink": "..."
}
```

### PATCH /api/admin/hero-slides/:id
Cập nhật slide

### DELETE /api/admin/hero-slides/:id
Xóa slide

### POST /api/admin/hero-slides/reorder
Sắp xếp lại thứ tự

**Request:**
```json
{
  "slideIds": ["hero-003", "hero-001", "hero-002", "hero-004"]
}
```

### POST /api/admin/upload/hero-background
Upload ảnh nền

**Request:** multipart/form-data with file

**Response:**
```json
{
  "url": "https://cdn.mystory.com/backgrounds/hero-123.jpg"
}
```

### GET /api/admin/hero-settings
Lấy cài đặt

### PATCH /api/admin/hero-settings
Cập nhật cài đặt

## Database Schema (Suggested)

```sql
CREATE TABLE hero_slides (
  id VARCHAR(50) PRIMARY KEY,
  story_id VARCHAR(50) NOT NULL,
  title VARCHAR(100) NOT NULL,
  author VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  background VARCHAR(255) NOT NULL,
  background_gradient VARCHAR(100),
  cta_text VARCHAR(20) DEFAULT 'Đọc ngay',
  cta_link VARCHAR(255) NOT NULL,
  display_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (story_id) REFERENCES stories(id) ON DELETE CASCADE
);

CREATE INDEX idx_hero_slides_order ON hero_slides(display_order);
CREATE INDEX idx_hero_slides_story ON hero_slides(story_id);

CREATE TABLE hero_settings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  auto_play_enabled BOOLEAN DEFAULT TRUE,
  auto_play_interval INT DEFAULT 5000,
  show_navigation_arrows BOOLEAN DEFAULT TRUE,
  show_pagination BOOLEAN DEFAULT TRUE,
  transition_duration INT DEFAULT 500,
  max_slides INT DEFAULT 10,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Best Practices

### Content

1. **Title**: Ngắn gọn, hấp dẫn, dễ đọc
2. **Description**: 2-3 câu, highlight điểm đặc biệt của truyện
3. **Author**: Tên tác giả chính xác
4. **CTA**: Rõ ràng, kêu gọi hành động

### Images

1. Luôn optimize ảnh trước khi upload
2. Sử dụng WebP format nếu có thể
3. Test ảnh trên nhiều màn hình
4. Đảm bảo text dễ đọc trên ảnh nền

### Performance

1. Giới hạn số slides (recommend: 4-6 slides)
2. Lazy load ảnh nền
3. Preload ảnh của slide đầu tiên
4. Optimize interval time (recommend: 5-7 seconds)

### UX

1. Cho phép user tắt auto-play khi họ tương tác
2. Hiển thị loading state khi upload ảnh
3. Preview trước khi save
4. Confirm trước khi delete

## Troubleshooting

### Ảnh không hiển thị

- Check URL ảnh có đúng không
- Verify ảnh tồn tại trên server/CDN
- Check CORS settings
- Verify image dimensions

### Gradient không đúng

- Check Tailwind CSS class syntax
- Verify opacity value (0-100)
- Ensure color hex code is valid

### Auto-slide không hoạt động

- Check `autoPlayEnabled` setting
- Verify interval value (minimum: 1000ms)
- Check for console errors

## Migration Checklist

Khi triển khai admin panel:

- [ ] Setup database tables
- [ ] Implement API endpoints
- [ ] Create admin UI components
- [ ] Add image upload functionality
- [ ] Implement validation
- [ ] Add error handling
- [ ] Test on multiple devices
- [ ] Setup CDN for images
- [ ] Add analytics tracking
- [ ] Create backup/restore feature
- [ ] Document admin workflows
- [ ] Train admin users

## Support

Nếu có vấn đề, tham khảo:
- `src/config/hero.config.ts` - Configuration
- `src/components/home/HeroSection.tsx` - Component
- `docs/DESIGN_SPECIFICATIONS.md` - Design specs
- `docs/BACKEND_INTEGRATION.md` - API integration
