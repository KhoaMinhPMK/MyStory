# MyStory Project Structure

## 📁 Cấu trúc thư mục

```
mystory/
├── docs/                              # 📚 Documentation
│   ├── COMPONENTS.md                  # Component API documentation
│   ├── DESIGN_SPECIFICATIONS.md       # Design system & color palette
│   ├── BACKEND_INTEGRATION.md         # API integration guide
│   ├── ADMIN_IMAGE_MANAGEMENT.md      # Image upload guidelines
│   └── HERO_SECTION_ADMIN_GUIDE.md    # Hero section management
│
├── public/                            # 🎨 Static assets
│   ├── assets/
│   │   ├── thumnail/                 # Story thumbnails (600x800px)
│   │   │   ├── 1.png
│   │   │   ├── 2.png
│   │   │   └── ... (20 files)
│   │   ├── background/               # Hero backgrounds (1920x1080px)
│   │   │   ├── hero-1.jpg
│   │   │   └── ...
│   │   ├── logo/                     # Logo assets
│   │   └── avatar/                   # User avatars
│   │
│   └── [next static files]
│
├── src/
│   ├── app/                          # 📄 Next.js App Router
│   │   ├── page.tsx                  # Home page
│   │   ├── layout.tsx                # Root layout
│   │   ├── globals.css               # Global styles
│   │   │
│   │   └── stories/                  # Story list pages
│   │       ├── chat/
│   │       │   └── page.tsx          # Chat stories list
│   │       ├── short/
│   │       │   └── page.tsx          # Short stories list
│   │       └── recommended/
│   │           └── page.tsx          # Recommended stories list
│   │
│   ├── components/                   # 🧩 React Components
│   │   ├── layout/                   # Layout components
│   │   │   └── Header.tsx            # Dynamic header with scroll detection
│   │   │
│   │   ├── home/                     # Home page sections
│   │   │   ├── HeroSection.tsx       # Hero slider (uses hero.config)
│   │   │   ├── FeaturedSection.tsx   # Featured stories grid
│   │   │   ├── ChatStoriesSection.tsx        # Chat stories slider
│   │   │   ├── ShortStoriesSection.tsx       # Short stories slider
│   │   │   ├── RecommendedSection.tsx        # Recommended slider
│   │   │   └── FeaturesSection.tsx   # Features showcase
│   │   │
│   │   └── common/                   # Reusable components
│   │       └── StoryCard.tsx         # Story card component
│   │
│   ├── config/                       # ⚙️ Configuration
│   │   ├── assets.config.ts          # Asset management & CDN
│   │   └── hero.config.ts            # Hero section configuration
│   │
│   ├── services/                     # 🔌 Service Layer
│   │   └── story.service.ts          # Story data service (Mock → API)
│   │
│   └── types/                        # 📝 TypeScript Definitions
│       └── story.types.ts            # Story interfaces & enums
│
├── .gitignore
├── next.config.ts                    # Next.js configuration
├── package.json                      # Dependencies
├── tsconfig.json                     # TypeScript configuration
├── tailwind.config.ts                # Tailwind CSS configuration
├── postcss.config.mjs                # PostCSS configuration
└── README.md                         # Project README
```

## 📋 Nguyên tắc tổ chức code

### 1. Separation of Concerns

#### Configuration (`src/config/`)
- Chứa tất cả cấu hình tập trung
- Dễ dàng thay đổi mà không ảnh hưởng component
- Hỗ trợ admin panel trong tương lai

#### Services (`src/services/`)
- Layer trung gian giữa UI và data
- Mock data dễ dàng chuyển thành API calls
- Tất cả async operations nằm ở đây

#### Types (`src/types/`)
- TypeScript interfaces và enums
- Đảm bảo type safety toàn dự án
- Single source of truth cho data structure

#### Components (`src/components/`)
- Presentational components
- Nhận data qua props
- Không chứa business logic phức tạp

### 2. File Naming Conventions

```
PascalCase:
- Components: HeroSection.tsx, StoryCard.tsx
- Types: Story, StoryType, Genre

camelCase:
- Functions: getStoryById, validateImageFile
- Variables: currentSlide, isLoading

kebab-case:
- Files in public: hero-1.jpg, 1.png
- Routes: /stories/chat

SCREAMING_SNAKE_CASE:
- Constants: HERO_SLIDES, HERO_SETTINGS
- Environment: NEXT_PUBLIC_CDN_URL
```

### 3. Component Structure

```typescript
// 1. Imports (grouped)
import { useState } from 'react';          // React
import { ChevronRight } from 'lucide-react'; // External libraries
import StoryCard from '@/components/...';   // Internal components
import { Story } from '@/types/...';        // Types
import { StoryService } from '@/services/...'; // Services

// 2. Component Documentation
/**
 * ComponentName
 * Description of what this component does
 * Features: List of key features
 */

// 3. Component Definition
export default function ComponentName() {
  // 4. State & Hooks
  const [state, setState] = useState();
  
  // 5. Event Handlers
  const handleClick = () => {};
  
  // 6. Effects
  useEffect(() => {}, []);
  
  // 7. Render
  return <div>...</div>;
}
```

### 4. CSS/Styling Conventions

#### Tailwind Classes Order
```typescript
className="
  // Layout
  flex items-center justify-between
  
  // Spacing
  px-4 py-2 gap-4
  
  // Sizing
  w-full h-12
  
  // Typography
  text-lg font-bold text-gray-800
  
  // Colors
  bg-white border border-gray-200
  
  // Effects
  rounded-xl shadow-lg backdrop-blur-sm
  
  // Transitions
  transition-all duration-300 hover:scale-105
"
```

#### Custom Colors (Pastel Theme)
```css
--color-blue-pastel: #a8ddfd
--color-purple-pastel: #d6c0fe
--color-pink-pastel: #f3c9f9
--color-lavender-pastel: #a8b1fc
```

### 5. State Management

#### Local State (useState)
- Component-specific UI state
- Form inputs
- Toggle states

#### Async State Pattern
```typescript
const [data, setData] = useState<Type[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  const loadData = async () => {
    try {
      setLoading(true);
      const result = await Service.getData();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  loadData();
}, []);
```

### 6. API Integration Pattern

#### Current (Mock)
```typescript
// story.service.ts
export class StoryService {
  private static delay() { /* simulate network */ }
  
  static async getStories() {
    await this.delay();
    return mockData;
  }
}
```

#### Future (Real API)
```typescript
// story.service.ts
export class StoryService {
  private static baseUrl = process.env.NEXT_PUBLIC_API_URL;
  
  static async getStories() {
    const response = await fetch(`${this.baseUrl}/stories`);
    return response.json();
  }
}
```

**No component code needs to change!**

## 🎯 Clean Code Practices

### 1. Single Responsibility
- Mỗi file/function làm một việc
- Component nhỏ, tập trung
- Helper functions độc lập

### 2. DRY (Don't Repeat Yourself)
- Reusable components (StoryCard)
- Centralized configs (hero.config, assets.config)
- Shared types (story.types)

### 3. Meaningful Names
```typescript
// ❌ Bad
const d = new Date();
const arr = data.filter(x => x.y > 10);

// ✅ Good
const currentDate = new Date();
const featuredStories = stories.filter(story => story.rating > 10);
```

### 4. Comments
```typescript
// Document WHY, not WHAT
// ❌ Bad
// Set loading to true
setLoading(true);

// ✅ Good
// Prevent user interaction while data is being fetched
setLoading(true);
```

### 5. Error Handling
```typescript
try {
  await riskyOperation();
} catch (error) {
  console.error('Failed to load stories:', error);
  // Show user-friendly message
  setError('Không thể tải truyện. Vui lòng thử lại.');
}
```

## 🔒 Security Considerations

### 1. Environment Variables
```env
# .env.local (not committed)
NEXT_PUBLIC_CDN_URL=https://cdn.mystory.com
NEXT_PUBLIC_API_URL=https://api.mystory.com
DATABASE_URL=postgresql://...
```

### 2. Image Validation
```typescript
validateImageFile(file, 'thumbnail');
// - Check file size
// - Validate MIME type
// - Verify dimensions
```

### 3. Input Sanitization
```typescript
// Always validate/sanitize user input
const cleanTitle = DOMPurify.sanitize(userInput);
```

## 📊 Performance Guidelines

### 1. Image Optimization
- Use Next/Image component
- Set priority for above-fold images
- Lazy load off-screen images
- Use WebP format when possible

### 2. Code Splitting
- Dynamic imports for large components
- Separate route chunks automatically

### 3. Memoization
```typescript
const memoizedValue = useMemo(() => {
  return expensiveComputation(data);
}, [data]);
```

## 🧪 Testing Strategy (Future)

### Unit Tests
- Helper functions
- Validation logic
- Utility functions

### Integration Tests
- Service layer
- API calls
- Component interactions

### E2E Tests
- Critical user flows
- Checkout process
- Admin panel operations

## 📱 Responsive Design

### Breakpoints
```typescript
sm: 640px   // Small devices
md: 768px   // Tablets
lg: 1024px  // Desktops
xl: 1280px  // Large desktops
2xl: 1536px // Extra large
```

### Mobile-First Approach
```typescript
// Base styles (mobile)
className="text-sm"

// Larger screens
className="text-sm md:text-base lg:text-lg"
```

## 🚀 Deployment Checklist

- [ ] All images optimized
- [ ] Environment variables set
- [ ] Error boundaries implemented
- [ ] Loading states added
- [ ] SEO meta tags configured
- [ ] Analytics integrated
- [ ] CDN configured
- [ ] Database migrations run
- [ ] API endpoints tested
- [ ] Admin panel secured

## 📚 Documentation Standards

### Component Documentation
- Purpose and features
- Props interface
- State management
- Dependencies
- Usage examples

### API Documentation
- Endpoint URL
- Request/response format
- Authentication requirements
- Error codes
- Rate limiting

### Configuration Documentation
- Available options
- Default values
- Validation rules
- Admin panel integration

## 🔄 Git Workflow

### Branch Naming
```
feature/hero-slider
fix/image-loading
refactor/story-service
docs/admin-guide
```

### Commit Messages
```
feat: Add hero section with auto-slide
fix: Resolve image loading issue on Safari
refactor: Extract story card component
docs: Update admin management guide
style: Format code with Prettier
```

## 👥 Team Collaboration

### Code Review Checklist
- [ ] Code follows project conventions
- [ ] No hardcoded values
- [ ] Error handling present
- [ ] Types defined
- [ ] Comments added where needed
- [ ] Responsive design implemented
- [ ] Performance optimized
- [ ] Documentation updated

### Pull Request Template
```markdown
## Changes
- Brief description of changes

## Testing
- How to test the changes

## Screenshots
- Before/after images if UI changed

## Checklist
- [ ] Code reviewed
- [ ] Tests passing
- [ ] Documentation updated
```

## 📞 Getting Help

- Check `docs/` folder for guides
- Review similar components
- Check Next.js documentation
- Search project for examples

---

**Remember:** Clean code is not just about following rules, it's about making the codebase maintainable and understandable for future developers (including yourself!).
