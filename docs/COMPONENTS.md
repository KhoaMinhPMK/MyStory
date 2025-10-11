# Components Documentation

## Configuration Files

### Hero Configuration

**Location:** `src/config/hero.config.ts`

#### Description
Centralized configuration for Hero Section slides and settings. Designed for easy admin panel integration.

#### Interfaces
```typescript
interface HeroSlide {
  id: string;
  storyId: string;
  title: string;
  author: string;
  description: string;
  background: string;
  backgroundGradient: string;
  ctaText: string;
  ctaLink: string;
}

HERO_SETTINGS = {
  autoPlayEnabled: true,
  autoPlayInterval: 5000,
  showNavigationArrows: true,
  showPagination: true,
  transitionDuration: 500,
  maxSlides: 10
}
```

#### Helper Functions
- `getHeroSlideById(id)` - Find slide by ID
- `getHeroSlideByStoryId(storyId)` - Find slide by story ID
- `validateHeroSlide(slide)` - Validate slide data
- `heroAdminHelpers` - Admin panel functions (future)

#### Admin Integration
Ready for admin panel with:
- Add/update/delete slides
- Reorder slides
- Upload background images
- Update settings

**See:** `docs/HERO_SECTION_ADMIN_GUIDE.md` for full documentation

### Assets Configuration

**Location:** `src/config/assets.config.ts`

#### Description
Centralized asset management system with CDN support.

#### Helper Functions
- `getThumbnailUrl(filename)` - Story thumbnail path
- `getBackgroundUrl(filename)` - Background image path
- `getLogoUrl(filename)` - Logo asset path
- `getAvatarUrl(filename)` - User avatar path
- `validateImageFile(file, type)` - Validate uploaded images
- `generateFilename(prefix, extension)` - Generate unique filenames

**See:** `docs/ADMIN_IMAGE_MANAGEMENT.md` for upload guidelines

---

## Layout Components

### Header Component

**Location:** `src/components/layout/Header.tsx`

#### Description
🎯 **ENHANCED WITH FRAMER MOTION ANIMATIONS**
iOS-style glass morphism header with dynamic color changes and professional animations. Features island/floating bar design with backdrop blur effect and smooth interactions.

#### Features
- ✅ Custom logo with white rounded square background
- ✅ Navigation menu with 4 items (Chủ Đề, Thể loại, Lịch Đăng, Đọc Chung)
- ✅ Glass morphism search bar with pastel gradient
- ✅ "Nạp xu" button with gradient effect + loading states
- ✅ User avatar with pastel gradient circle
- ✅ Dynamic text color (white in hero, gray/gradient after scroll)
- ✅ Island floating bar with rounded-full shape
- ✅ Responsive design (Desktop & Mobile)

#### 🎨 NEW ANIMATION FEATURES
- ✨ **Framer Motion Integration**: Professional spring physics animations
- ✨ **Logo Animation**: Hover scale + rotation + tap feedback
- ✨ **Navigation Hover**: Lift-up + underline expansion + background glow
- ✨ **Search Bar**: Focus scale + shadow + smooth transitions
- ✨ **Mobile Menu**: Slide-in from right + stagger item animations
- ✨ **Hamburger Button**: Morphing lines animation (lines → X)
- ✨ **Button Effects**: Scale + shadow + loading spinner animations
- ✨ **Stagger Entrance**: Elements animate in sequence on load
- ✨ **Performance Optimized**: GPU acceleration + scroll throttling
- ✨ **Accessibility**: Respects `prefers-reduced-motion`

#### State Management
```typescript
const [searchQuery, setSearchQuery] = useState('');
const [isSearchFocused, setIsSearchFocused] = useState(false);
const [isInHeroSection, setIsInHeroSection] = useState(true);
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
const [isLoading, setIsLoading] = useState(false);

// Motion values for scroll-based animations
const scrollY = useMotionValue(0);
const headerOpacity = useTransform(scrollY, [0, 100], [0.9, 1]);
const headerScale = useTransform(scrollY, [0, 100], [0.98, 1]);
```

#### Animation Configuration
**Dependencies:**
- `framer-motion` - Animation library
- `@/lib/animations` - Custom animation configs
- `@/hooks/usePerformance` - Performance optimization hooks

**Key Animation Files:**
- `src/lib/animations.ts` - Animation variants & spring configs
- `src/hooks/usePerformance.ts` - Performance optimization hooks
- `docs/HEADER_ANIMATIONS.md` - Complete animation guide

#### Dynamic Behavior
- **Scroll Detection:** Changes colors at 600px scroll position
- **In Hero (scrollY < 600px):**
  - Logo text: White
  - Navigation: White
  - Search text: White
  - Icons: White
  
- **After Hero (scrollY >= 600px):**
  - Logo text: Gradient pastel
  - Navigation: Gray 700
  - Search text: Gray 700
  - Icons: Pastel purple

#### Styling
- **Background:** `bg-white/40 backdrop-blur-xl` (glass effect)
- **Shape:** `rounded-full` (pill shape)
- **Position:** `fixed top-0` with `px-4 pt-4` (island effect)
- **Border:** `border border-white/30`
- **Shadow:** `shadow-2xl shadow-black/10`

#### Navigation Items
```typescript
[
  { label: 'Chủ Đề', href: '/topics' },
  { label: 'Thể loại', href: '/categories' },
  { label: 'Lịch Đăng', href: '/schedule' },
  { label: 'Đọc Chung', href: '/community' }
]
```

#### Dependencies
- `next/link` - Client-side navigation
- `next/image` - Optimized logo image
- `react` - useState, useEffect hooks
- `lucide-react` - Icons (Search, User)

---

## Home Page Components

### HeroSection Component

**Location:** `src/components/home/HeroSection.tsx`

#### Description
Netflix-style auto-sliding carousel showcasing featured stories with full-screen background images, story metadata, and call-to-action buttons.

#### Features
- ✅ Auto-play carousel (5 second intervals)
- ✅ Manual navigation (previous/next arrows)
- ✅ Slide indicators (dots)
- ✅ Story information overlay (title, subtitle, author, rating, tags)
- ✅ Gradient overlays for text readability
- ✅ Pastel-colored bottom fade
- ✅ CTA buttons (Đọc ngay, Chi tiết)
- ✅ Responsive height (600px → 700px → 800px)

#### Story Data Structure
```typescript
{
  id: number;
  image: string; // Path to background image
  title: string; // Story title
  subtitle: string; // Story subtitle
  author: string; // Author name
  description: string; // Story description
  rating: number; // IMDb-style rating
  episodes: string; // Badge (CEO, Đã Full, Còn tiếp)
  year: string; // Publication year
  duration: string; // Chapter count
  tags: string[]; // Genre tags
}
```

#### Current Stories
1. **Cô Vợ Câm** - Vô Nhất Vô Bửu (CEO, 9.2★, 145 chương)
2. **Yêu Anh, Bang Chủ Ác Ma** - Song Tử (Đã Full, 8.8★, 280 chương)
3. **Vợ Nhỏ Nhút Nhát, Chồng À! Anh Đừng Qua Đây** - Tiểu Cam Cam (Còn tiếp, 9.0★, 156 chương)
4. **Long Vương Trở Lại** - Cuồng Phong (Còn tiếp, 9.5★, 320 chương)

#### State Management
```typescript
const [currentSlide, setCurrentSlide] = useState(0);
const [isAutoPlaying, setIsAutoPlaying] = useState(true);
```

#### Auto-Play Logic
```typescript
useEffect(() => {
  if (!isAutoPlaying) return;
  const interval = setInterval(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, 5000);
  return () => clearInterval(interval);
}, [isAutoPlaying, totalSlides]);
```

#### Image Requirements
- **Size:** 1920x1080px (16:9 aspect ratio)
- **Format:** PNG/JPG
- **Quality:** 100%
- **Location:** `public/assets/backgrounds/`
- **Files:** `1.png`, `2.png`, `3.png`, `4.png`

#### Typography
- **Title:** `text-4xl md:text-5xl lg:text-7xl`, white, break-words, hyphens-none
- **Subtitle:** `text-lg md:text-xl`, pastel pink (#f3c9f9)
- **Author:** `text-sm md:text-base`, cyan (#addeff), italic
- **Description:** `text-base md:text-lg`, white/90, line-clamp-3

---

### FeaturedSection Component

**Location:** `src/components/home/FeaturedSection.tsx`

#### Description
Grid layout showcasing category cards and story placeholders with hover effects.

#### Features
- ✅ 4 category cards with unified pastel gradient icons
- ✅ Hover animations (scale, shadow)
- ✅ 8 story card placeholders
- ✅ Responsive grid (1 → 2 → 3 → 4 columns)

#### Category Cards
All icons use unified gradient: `from-[#a8b1fc] to-[#d6c0fe]`

```typescript
[
  { icon: Flame, title: 'Đang Hot', href: '/trending' },
  { icon: TrendingUp, title: 'Xu hướng', href: '/trending' },
  { icon: Clock, title: 'Mới cập nhật', href: '/recent' },
  { icon: Star, title: 'Yêu thích', href: '/favorites' }
]
```

#### Story Card Specifications
- **Image Height:** `h-64` (256px)
- **Recommended Image Size:** 600x800px (3:4 portrait ratio)
- **Format:** WebP (optimized)
- **Current State:** Gradient placeholders

#### Dependencies
- `next/link` - Navigation
- `lucide-react` - Icons (TrendingUp, Clock, Star, Flame)

---

### FeaturesSection Component

**Location:** `src/components/home/FeaturesSection.tsx`

#### Description
Showcase of platform features with icon cards.

#### Features
- ✅ 4 feature cards
- ✅ Icon + title + description layout
- ✅ Responsive grid (1 → 2 → 4 columns)

---

## Page Components

### Home Page

**Location:** `src/app/page.tsx`

#### Structure
```tsx
export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturedSection />
      <FeaturesSection />
    </main>
  );
}
```

#### Sections
1. **Hero:** Full-screen carousel with featured stories
2. **Featured:** Category cards + story grid
3. **Features:** Platform features showcase

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Header
│   ├── page.tsx            # Home page composition
│   ├── globals.css         # Global styles
│   └── favicon.ico         # Favicon
├── components/
│   ├── layout/
│   │   └── Header.tsx      # Main header component
│   └── home/
│       ├── HeroSection.tsx       # Netflix-style carousel
│       ├── FeaturedSection.tsx   # Category + story grid
│       └── FeaturesSection.tsx   # Platform features
public/
├── assets/
│   ├── logo/
│   │   └── logo.jpg        # Main logo (400x400px)
│   └── backgrounds/
│       ├── 1.png           # Hero slide 1 (1920x1080px)
│       ├── 2.png           # Hero slide 2
│       ├── 3.png           # Hero slide 3
│       └── 4.png           # Hero slide 4
docs/
├── COMPONENTS.md           # This file
├── DESIGN_SPECIFICATIONS.md # Design system & image specs
└── PROJECT_STRUCTURE.md    # Project architecture
```

---

## Code Style Guidelines

### Naming Conventions
- **Components:** PascalCase (e.g., `HeroSection.tsx`)
- **Files:** PascalCase for components, kebab-case for utilities
- **Variables:** camelCase (e.g., `isSearchFocused`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `MAX_SLIDES`)

### Component Structure
```typescript
'use client'; // If using client-side features

import statements...

/**
 * Component Description
 * Features: List key features
 */
export default function ComponentName() {
  // State
  const [state, setState] = useState();
  
  // Effects
  useEffect(() => {}, []);
  
  // Handlers
  const handleEvent = () => {};
  
  // Data
  const data = [];
  
  // Render
  return (...);
}
```

### CSS Classes
- Use Tailwind utility classes
- Group by category: layout → spacing → colors → effects
- Use custom colors from palette: `[#a8ddfd]`, `[#d6c0fe]`, etc.
- Transitions: Always use `duration-500` for consistency

---

**Last Updated:** 08/10/2025
**Version:** 2.0.0
