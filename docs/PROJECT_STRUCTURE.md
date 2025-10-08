# Project Structure# Cấu trúc dự án NovelToon



## Overview## Tổng quan

MyStory - Nền tảng đọc truyện hiện đại với Next.js 15, TypeScript, và Tailwind CSSDự án NovelToon - Nền tảng đọc và sáng tác truyện online



---**Stack công nghệ:**

- Next.js 15 (App Router)

## Directory Structure- TypeScript

- Tailwind CSS

```- React 19

mystory/

├── docs/                              # 📚 Documentation---

│   ├── COMPONENTS.md                  # Component documentation

│   ├── DESIGN_SPECIFICATIONS.md       # Design system & specs## Cấu trúc thư mục

│   ├── PROJECT_STRUCTURE.md           # This file

│   └── BACKEND_INTEGRATION.md         # API integration guide```

│mystory/

├── public/                            # 🌐 Static assets├── docs/                          # Tài liệu dự án

│   └── assets/│   ├── PROJECT_STRUCTURE.md       # Cấu trúc và quy tắc dự án

│       ├── logo/│   └── COMPONENTS.md              # Tài liệu components

│       │   └── logo.jpg               # Main logo (400x400px)│

│       └── backgrounds/├── public/                        # Static assets

│           ├── 1.png                  # Hero carousel slide 1 (1920x1080px)│   └── *.svg                      # Icons và hình ảnh tĩnh

│           ├── 2.png                  # Hero carousel slide 2│

│           ├── 3.png                  # Hero carousel slide 3├── src/

│           └── 4.png                  # Hero carousel slide 4│   ├── app/                       # Next.js App Router

││   │   ├── layout.tsx            # Root layout với Header

├── src/                               # 💻 Source code│   │   ├── page.tsx              # Trang chủ

│   ├── app/                           # Next.js 15 App Router│   │   └── globals.css           # Global styles

│   │   ├── layout.tsx                 # Root layout with Header│   │

│   │   ├── page.tsx                   # Home page│   ├── components/                # React components

│   │   ├── globals.css                # Global styles│   │   └── layout/               # Layout components

│   │   └── favicon.ico                # Favicon│   │       └── Header.tsx        # Header navigation component

│   ││   │

│   ├── components/                    # React components│   ├── lib/                       # (Sẽ thêm) Utilities và helpers

│   │   ├── common/                    # Reusable components│   └── types/                     # (Sẽ thêm) TypeScript types

│   │   │   └── StoryCard.tsx          # Story card component│

│   │   │├── eslint.config.mjs              # ESLint configuration

│   │   ├── layout/                    # Layout components├── next.config.ts                 # Next.js configuration

│   │   │   └── Header.tsx             # Main header with glass morphism├── tsconfig.json                  # TypeScript configuration

│   │   │├── tailwind.config.ts             # Tailwind CSS configuration

│   │   └── home/                      # Home page sections└── package.json                   # Dependencies

│   │       ├── HeroSection.tsx        # Netflix-style carousel```

│   │       ├── FeaturedSection.tsx    # Category cards + story grid

│   │       ├── ChatStoriesSection.tsx # Chat stories section---

│   │       ├── ShortStoriesSection.tsx # Short stories section

│   │       ├── RecommendedSection.tsx # Personalized recommendations## Quy tắc đặt tên

│   │       └── FeaturesSection.tsx    # Platform features

│   │### Components

│   ├── types/                         # 📝 TypeScript types- **PascalCase** cho tên component: `Header.tsx`, `StoryCard.tsx`

│   │   └── story.types.ts             # Story, Chapter, User interfaces- Components được tổ chức theo chức năng:

│   │  - `layout/` - Components liên quan đến layout (Header, Footer, Sidebar)

│   └── services/                      # 🔌 API services  - `ui/` - UI components tái sử dụng (Button, Input, Card)

│       └── story.service.ts           # Story data service (mock + helpers)  - `features/` - Feature-specific components

│

├── .eslintrc.json                     # ESLint configuration### Files và Folders

├── .gitignore                         # Git ignore rules- **kebab-case** cho folders: `user-profile/`, `story-list/`

├── eslint.config.mjs                  # ESLint modern config- **PascalCase** cho React components: `Header.tsx`

├── next.config.ts                     # Next.js configuration- **camelCase** cho utilities: `formatDate.ts`, `apiHelpers.ts`

├── next-env.d.ts                      # Next.js TypeScript declarations

├── package.json                       # Dependencies & scripts### Variables và Functions

├── postcss.config.mjs                 # PostCSS configuration- **camelCase**: `const userName`, `function fetchStories()`

├── README.md                          # Project README- **UPPER_SNAKE_CASE** cho constants: `const API_BASE_URL`

└── tsconfig.json                      # TypeScript configuration

```---



---## Quy tắc code



## Key Technologies### 1. Clean Code

- Mỗi component một file

### Core Stack- Mỗi file không quá 300 dòng

- **Framework:** Next.js 15 (App Router)- Functions nhỏ, làm một việc duy nhất

- **Language:** TypeScript 5- Tên biến phải mô tả rõ ràng

- **Styling:** Tailwind CSS 3

- **UI Icons:** Lucide React### 2. TypeScript

- **Image Optimization:** Next/Image- Luôn khai báo types/interfaces

- Tránh dùng `any`

### Design System- Sử dụng type inference khi có thể

- **Color Palette:** Custom pastel colors (#a8ddfd, #d6c0fe, #f3c9f9, etc.)

- **Glass Morphism:** backdrop-blur with opacity### 3. Components

- **Animations:** Tailwind transitions (duration-500)- Functional components + hooks

- Props interface được định nghĩa rõ ràng

---- JSDoc comments cho các props phức tạp



## Component Architecture### 4. Styling

- Tailwind CSS là ưu tiên

### Layout Hierarchy- Mobile-first responsive design

```- Consistent spacing và colors

RootLayout (layout.tsx)

└── Header (fixed glass morphism)---

    └── Page Content

        ├── HeroSection (carousel)## Color Palette

        ├── FeaturedSection (categories)

        ├── ChatStoriesSection```css

        ├── ShortStoriesSectionPrimary Blue: #4A90E2

        ├── RecommendedSectionSecondary Cyan: #5EC3E8

        └── FeaturesSectionGray Text: #374151, #6B7280

```Background: #F9FAFB

White: #FFFFFF

### Data Flow```

```

Component → Service → Mock Data → UI---

           ↓

        (Future: Real API)## Git Workflow

```

### Branch naming

---- `feature/` - Tính năng mới

- `fix/` - Bug fixes

## File Naming Conventions- `docs/` - Documentation

- `refactor/` - Code refactoring

### Components

- **PascalCase:** `StoryCard.tsx`, `HeroSection.tsx`### Commit messages

- **Location:** Grouped by feature/function```

feat: Add user authentication

### Servicesfix: Resolve header layout issue

- **camelCase + .service:** `story.service.ts`, `api.service.ts`docs: Update component documentation

- **Purpose:** API calls, data manipulationstyle: Format code with prettier

refactor: Improve story card component

### Types```

- **camelCase + .types:** `story.types.ts`, `user.types.ts`

- **Purpose:** TypeScript interfaces & enums---



### Documentation## Testing Strategy

- **UPPERCASE:** `README.md`, `COMPONENTS.md`- Unit tests cho utilities

- **Purpose:** Project documentation- Component tests cho UI components

- Integration tests cho features

---- E2E tests cho critical flows



## Code Organization Principles---



### 1. Separation of Concerns**Cập nhật lần cuối:** 07/10/2025

```typescript
// ❌ Bad: Logic + UI mixed
function Component() {
  const [data, setData] = useState([]);
  fetch('/api/stories').then(res => setData(res.data));
  return <div>{data.map(...)}</div>
}

// ✅ Good: Separated
function Component() {
  const stories = useStories(); // Custom hook
  return <StoryGrid stories={stories} />; // Pure UI
}
```

### 2. Type Safety
```typescript
// ✅ Always use TypeScript interfaces
interface StoryCardProps {
  story: Story;
  priority?: boolean;
}

export default function StoryCard({ story, priority = false }: StoryCardProps) {
  // ...
}
```

### 3. Reusability
```typescript
// ✅ Create reusable components
<StoryCard story={story} priority={true} />

// Not one-off implementations
```

---

## Development Workflow

### Adding New Features
1. **Create Types** (`src/types/`)
2. **Create Service** (`src/services/`)
3. **Create Component** (`src/components/`)
4. **Update Documentation** (`docs/`)

### Adding New Sections
1. Create section component in `src/components/home/`
2. Import in `src/app/page.tsx`
3. Document in `docs/COMPONENTS.md`

---

## Future Expansion Areas

### Planned Directories
```
src/
├── hooks/              # Custom React hooks
├── utils/              # Helper functions
├── contexts/           # React contexts
├── middleware/         # API middleware
└── lib/                # Third-party lib configs
```

### Planned Pages
```
app/
├── story/
│   └── [id]/          # Story detail page
├── stories/
│   ├── chat/          # Chat stories listing
│   ├── short/         # Short stories listing
│   └── recommended/   # Recommended stories
├── author/
│   └── [id]/          # Author profile
└── search/            # Search page
```

---

**Last Updated:** 08/10/2025
**Version:** 2.0.0
