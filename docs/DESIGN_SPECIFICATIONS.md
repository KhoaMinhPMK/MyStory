f# Design Specifications

## Color Palette

### Primary Colors
```css
#a8ddfd - Sky Blue (Pastel)
#d6c0fe - Lavender (Pastel)
#f3c9f9 - Pink (Pastel)
#a8b1fc - Purple Blue
#addeff - Cyan
#c3bdfb - Light Purple
```

### Usage
- **Header Background:** `bg-white/40` with `backdrop-blur-xl`
- **Gradient Buttons:** `from-[#a8b1fc] via-[#d6c0fe] to-[#f3c9f9]`
- **Text on Hero:** White (`text-white`)
- **Text on Content:** Gray 700 (`text-gray-700`)
- **Hover States:** Pastel purple (`text-[#a8b1fc]`)

---

## Image Specifications

### Hero Carousel Images
**Location:** `public/assets/backgrounds/`

| Image | Filename | Recommended Size | Format | Quality |
|-------|----------|-----------------|--------|---------|
| Slide 1 | `1.png` | 1920x1080px | PNG/JPG | 90-100% |
| Slide 2 | `2.png` | 1920x1080px | PNG/JPG | 90-100% |
| Slide 3 | `3.png` | 1920x1080px | PNG/JPG | 90-100% |
| Slide 4 | `4.png` | 1920x1080px | PNG/JPG | 90-100% |

**Aspect Ratio:** 16:9 (widescreen)
**Display Height:** 
- Mobile: 600px
- Tablet: 700px
- Desktop: 800px

---

### Story Card Images (Placeholder)
**Current Implementation:** Gradient placeholders (no actual images yet)

| Element | Size | Format | Notes |
|---------|------|--------|-------|
| Story Thumbnail | 300x400px | JPG/WebP | Portrait ratio (3:4) |
| Cover Height | 256px (h-64) | - | Fixed in grid |
| Recommended | 600x800px | WebP | For retina displays |

**Optimization:**
```typescript
// next.config.ts
images: {
  formats: ['image/avif', 'image/webp'],
  qualities: [75, 90, 100]
}
```

---

### Logo Image
**Location:** `public/assets/logo/logo.jpg`

| Size | Format | Usage |
|------|--------|-------|
| 400x400px | JPG | Main logo |
| 40x40px | - | Display size in header |

**Container:** 
- White rounded square (`bg-white rounded-xl`)
- Shadow: `shadow-md shadow-[#a8ddfd]/30`

---

## Typography

### Font Families
- **Default:** System font stack (sans-serif)
- **Weight:** 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Hero Section Typography
```css
/* Title */
text-4xl md:text-5xl lg:text-7xl
font-bold
text-white
break-words hyphens-none

/* Subtitle */
text-lg md:text-xl
text-[#f3c9f9]
font-medium

/* Author */
text-sm md:text-base
text-[#addeff]
font-normal italic

/* Description */
text-base md:text-lg
text-white/90
line-clamp-3
```

### Content Typography
```css
/* Section Heading */
text-4xl md:text-5xl
font-bold
bg-gradient-to-r from-[#a8b1fc] via-[#d6c0fe] to-[#f3c9f9]
bg-clip-text text-transparent

/* Body Text */
text-base text-gray-600
```

---

## Spacing & Layout

### Container
```css
container mx-auto
px-4 lg:px-8
```

### Section Spacing
```css
py-16 /* Vertical padding */
```

### Card Spacing
```css
gap-6 /* Grid gap */
p-4 /* Card padding */
rounded-2xl /* Border radius */
```

---

## Glass Morphism Effect

### Header Glass Effect
```css
bg-white/40
backdrop-blur-xl
border border-white/30
shadow-2xl shadow-black/10
supports-[backdrop-filter]:bg-white/30
```

### Dynamic Behavior
- **In Hero Section:** Text is white
- **After Scroll (600px+):** Text changes to gray/gradient

---

## Animations & Transitions

### Standard Transition
```css
transition-all duration-500
```

### Hover Effects
```css
/* Scale */
hover:scale-105
active:scale-95

/* Shadow */
hover:shadow-2xl
hover:shadow-[#d6c0fe]/20
```

### Auto Carousel
- **Interval:** 5000ms (5 seconds)
- **Transition:** `duration-1000 ease-in-out`

---

## Responsive Breakpoints

| Breakpoint | Size | Usage |
|------------|------|-------|
| `sm` | 640px | Small devices |
| `md` | 768px | Tablets |
| `lg` | 1024px | Desktops |
| `xl` | 1280px | Large screens |

### Component Behavior
- **Header:** Fixed with island style, responsive padding
- **Hero:** Height adapts (600px → 700px → 800px)
- **Grid:** 1 col → 2 cols → 3 cols → 4 cols

---

**Last Updated:** 08/10/2025
**Version:** 1.0.0
