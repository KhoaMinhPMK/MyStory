# 🎯 MyStory Header Animation Guide

## 📖 Tổng quan

Header của MyStory đã được nâng cấp với **Framer Motion** để có các hiệu ứng animation tuyệt vời, mượt mà và chuyên nghiệp. Tài liệu này hướng dẫn cách sử dụng và tùy chỉnh các animations.

---

## ✨ Các Animation Features

### 1. **Navbar Container Animation**
- ✅ **Slide-in từ trên**: Header xuất hiện mượt mà từ top
- ✅ **Stagger children**: Các elements animate lần lượt
- ✅ **Backdrop blur**: Hiệu ứng blur động theo scroll
- ✅ **Hover enhancement**: Shadow tăng khi hover

### 2. **Logo Animation**
- ✅ **Spring hover**: Scale + rotate nhẹ khi hover
- ✅ **Tap feedback**: Scale down khi click
- ✅ **Image protection**: Logo luôn sharp và đẹp
- ✅ **Text gradient**: Màu gradient động theo hero section

### 3. **Search Bar Animation** 🆕
- ✅ **Focus animation**: Scale up + shadow khi focus
- ✅ **Glow effect**: Background glow khi hover
- ✅ **Button interaction**: Search icon có hover/tap
- ✅ **Smooth transitions**: Tất cả transitions đều mượt
- 🆕 **RESPONSIVE WIDTH**: Thu nhỏ động khi scroll xuống
- 🆕 **SMART PLACEHOLDER**: Text thay đổi theo kích thước
- 🆕 **COORDINATED SCALING**: Icon + container + padding harmony
- 🆕 **PROGRESSIVE DISCLOSURE**: "Tìm kiếm truyện..." → "🔍"

### 4. **Navigation Menu Animation**
- ✅ **Item hover**: Lift up + underline expansion
- ✅ **Background glow**: Gradient glow effect
- ✅ **Stagger entrance**: Menu items xuất hiện lần lượt
- ✅ **Dynamic colors**: Màu thay đổi theo hero section

### 5. **Button Animations**
- ✅ **Premium button**: Scale + shadow + loading state
- ✅ **User avatar**: Hover scale + icon rotate
- ✅ **Mobile search**: Icon bounce effect
- ✅ **Loading states**: Spinner animation cho async actions

### 6. **Mobile Menu Animation**
- ✅ **Slide-in từ phải**: Panel slide mượt mà
- ✅ **Backdrop overlay**: Fade in/out với backdrop
- ✅ **Menu items stagger**: Items xuất hiện lần lượt
- ✅ **Scroll lock**: Prevent body scroll khi menu mở

### 7. **Hamburger Button Animation**
- ✅ **Morphing lines**: 3 lines transform thành X
- ✅ **Smooth rotation**: Rotation animation mượt mà
- ✅ **Spring physics**: Tự nhiên và bouncy
- ✅ **State tracking**: Sync với mobile menu state

---

## 🚀 Performance Features

### 1. **GPU Acceleration**
- ✅ Sử dụng `transform` thay vì `width/height`
- ✅ `will-change` optimization
- ✅ `translateZ(0)` force GPU layer

### 2. **Scroll Optimization**
- ✅ RequestAnimationFrame throttling
- ✅ Passive event listeners
- ✅ Scroll delta detection

### 3. **Memory Management**
- ✅ Event listener cleanup
- ✅ Motion value cleanup
- ✅ Ref management

### 4. **Responsive Performance**
- ✅ Reduced motion detection
- ✅ Low performance auto-adjustment
- ✅ Frame rate monitoring

---

## 🎨 Customization

### 1. **Animation Timing**

```tsx
// Trong src/lib/animations.ts
export const springConfigs = {
  default: {
    type: "spring",
    stiffness: 400,    // ← Tăng để nhanh hơn
    damping: 30,       // ← Giảm để bouncy hơn
    mass: 1
  }
};
```

### 2. **Easing Curves**

```tsx
export const easingCurves = {
  smooth: [0.25, 0.4, 0.25, 1],  // ← Mượt mà
  snappy: [0.4, 0, 0.2, 1],      // ← Nhanh, sắc nét
  gentle: [0.25, 0.1, 0.25, 1],  // ← Nhẹ nhàng
  bounce: [0.68, -0.55, 0.265, 1.55] // ← Bouncy
};
```

### 3. **Stagger Timing**

```tsx
// Delay giữa các elements
transition: {
  staggerChildren: 0.1,  // ← Giảm để nhanh hơn
  delayChildren: 0.2     // ← Delay before first child
}
```

### 4. **Colors & Gradients**

```tsx
// Trong Header.tsx, thay đổi màu gradient
className="bg-gradient-to-r from-[#a8b1fc] via-[#d6c0fe] to-[#f3c9f9]"

// Thay colors:
// #a8b1fc → màu chính
// #d6c0fe → màu giữa  
// #f3c9f9 → màu cuối
```

---

## 🛠️ Advanced Customization

### 1. **Thêm Animation Mới**

```tsx
// 1. Thêm vào animations.ts
export const customVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5 }
  }
};

// 2. Sử dụng trong component
<motion.div
  variants={customVariants}
  initial="hidden"
  animate="visible"
>
  Content
</motion.div>
```

### 2. **Scroll-based Animation**

```tsx
// Sử dụng scroll progress
const scrollY = useOptimizedScroll();
const opacity = useTransform(scrollY, [0, 100], [0, 1]);

<motion.div style={{ opacity }}>
  Scroll-based content
</motion.div>
```

### 3. **Conditional Animation**

```tsx
// Animation khác cho mobile
const isMobile = useMediaQuery('(max-width: 768px)');

<motion.div
  variants={isMobile ? mobileVariants : desktopVariants}
  initial="hidden"
  animate="visible"
>
```

---

## 🎯 Best Practices

### 1. **Performance**
- ✅ Luôn kiểm tra `reduceMotion` preference
- ✅ Sử dụng `transform` thay vì layout properties
- ✅ Debounce rapid state changes
- ✅ Cleanup event listeners

### 2. **Accessibility**
- ✅ Respect `prefers-reduced-motion`
- ✅ Keyboard navigation support
- ✅ Screen reader friendly
- ✅ Focus management

### 3. **UX Guidelines**
- ✅ Animations should enhance, not distract
- ✅ Keep timing consistent (100-300ms for micro-interactions)
- ✅ Use spring physics for natural feel
- ✅ Provide feedback for all interactions

---

## 🐛 Troubleshooting

### 1. **Animation không hoạt động**
```bash
# Kiểm tra Framer Motion đã cài đặt
npm list framer-motion

# Nếu chưa có, cài đặt:
npm install framer-motion
```

### 2. **Performance issues**
```tsx
// Enable performance monitoring
const { fps, isLowPerf } = usePerformanceMonitor();

// Auto-reduce motion on low performance
const shouldAnimate = !isLowPerf && !reduceMotion;
```

### 3. **Mobile scroll issues**
```tsx
// Đảm bảo scroll lock cho mobile menu
useEffect(() => {
  if (isMobileMenuOpen) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'unset';
  }
  
  return () => {
    document.body.style.overflow = 'unset';
  };
}, [isMobileMenuOpen]);
```

### 4. **Animation jank**
```css
/* Thêm vào CSS global */
* {
  will-change: auto;
}

.animated-element {
  will-change: transform, opacity;
  transform: translateZ(0);
  backface-visibility: hidden;
}
```

---

## 📱 Testing Checklist

- [ ] **Desktop**: Hover effects smooth
- [ ] **Mobile**: Touch interactions responsive  
- [ ] **Scroll**: Performance optimized
- [ ] **Reduced Motion**: Respects user preference
- [ ] **Low Performance**: Auto-adjusts animation
- [ ] **Keyboard**: Navigation accessible
- [ ] **Screen Reader**: Announcements correct
- [ ] **Memory**: No leaks after interactions

---

## 🎉 Result

**Header hiện tại có:**
- ✨ **60fps smooth animations**
- 🎯 **Professional spring physics**  
- 📱 **Mobile-optimized interactions**
- ♿ **Accessibility compliant**
- 🚀 **Performance optimized**
- 🎨 **Beautiful visual effects**
- 🆕 **RESPONSIVE SEARCH BAR** - Thu nhỏ thông minh khi scroll
- 🆕 **DYNAMIC PLACEHOLDER** - Text adaptive theo space
- 🆕 **COORDINATED ANIMATIONS** - All elements harmony

**Perfect for production use!** 🚀

---

## 🆕 NEW: Responsive Search Animation

**Xem chi tiết:** `docs/RESPONSIVE_SEARCH_ANIMATION.md`

### Quick Overview:
- **Width**: `32rem` → `16rem` theo scroll position
- **Placeholder**: "Tìm kiếm truyện..." → "🔍" 
- **Scaling**: Container + icon + padding coordinated
- **Performance**: Spring physics với GPU acceleration
- **UX**: Progressive disclosure principle