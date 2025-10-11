'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { Search, User, Menu, X, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import {
  navbarVariants,
  logoVariants,
  navItemVariants,
  searchBarVariants,
  searchResponsiveConfig,
  buttonVariants,
  mobileMenuVariants,
  mobileMenuItemVariants,
  hamburgerVariants,
  underlineVariants,
  glowVariants,
  staggerContainer,
  springConfigs,
  easingCurves,
  isReducedMotion
} from '@/lib/animations';

/**
 * Header Component - iOS Style with Custom Pastel Colors
 * Color Palette: #a8ddfd #d6c0fe #f3c9f9 #a8b1fc #addeff #c3bdfb
 * Features: Minimalist design, Smooth animations, Rounded corners, Glass morphism
 * Dynamic color change: White in hero section, Gray when scrolled
 */
export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isInHeroSection, setIsInHeroSection] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Motion values for scroll-based animations
  const scrollY = useMotionValue(0);
  const headerOpacity = useTransform(scrollY, [0, 100], [0.9, 1]);
  const headerScale = useTransform(scrollY, [0, 100], [0.98, 1]);
  
  // Header and Search responsive width based on scroll
  const headerMaxWidth = useTransform(scrollY, [0, 200, 400], ['80rem', '70rem', '60rem']);
  const searchMaxWidth = useTransform(scrollY, [0, 200, 400], ['32rem', '24rem', '16rem']);
  
  // Refs for performance optimization
  const searchRef = useRef<HTMLInputElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  
  // Detect reduced motion preference
  const reduceMotion = isReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      // Hero section height is approximately 600-800px
      const heroHeight = 600;
      const scrollPosition = window.scrollY;
      
      // Update motion value for scroll-based animations
      scrollY.set(scrollPosition);
      
      // If scroll position is less than hero height, we're in hero section
      setIsInHeroSection(scrollPosition < heroHeight);
    };

    // Add scroll listener with performance optimization
    let ticking = false;
    const optimizedScrollHandler = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', optimizedScrollHandler, { passive: true });
    
    // Check initial position
    handleScroll();

    // Cleanup
    return () => window.removeEventListener('scroll', optimizedScrollHandler);
  }, [scrollY]);

  // Handle mobile menu body scroll lock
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

  // Handle escape key for mobile menu
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

  const navigationItems = [
    { label: 'Chủ Đề', href: '/topics' },
    { label: 'Thể loại', href: '/categories' },
    { label: 'Lịch Đăng', href: '/schedule' },
    { label: 'Đọc Chung', href: '/community' },
  ];

  return (
    <>
      <motion.header 
        className="fixed top-0 left-0 right-0 z-50 px-4 pt-4"
        variants={reduceMotion ? {} : navbarVariants}
        initial="hidden"
        animate="visible"
        style={{
          opacity: headerOpacity,
          scale: headerScale
        }}
      >
        <motion.div 
          className="mx-auto bg-white/40 backdrop-blur-xl rounded-full border border-white/30 shadow-2xl shadow-black/10 supports-[backdrop-filter]:bg-white/30"
          style={{
            maxWidth: headerMaxWidth
          }}
          whileHover={reduceMotion ? {} : {
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
            transition: { duration: 0.3, ease: easingCurves.smooth }
          }}
        >
          <div className="px-4 lg:px-6">
            <motion.div 
              className="flex items-center justify-between h-16"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
          {/* Logo - Animated with Framer Motion */}
          <motion.div
            variants={reduceMotion ? {} : navItemVariants}
          >
            <Link href="/" className="flex items-center space-x-2.5 flex-shrink-0">
              <motion.div 
                className="relative"
                variants={reduceMotion ? {} : logoVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
              >
                {/* White rounded square background with shadow */}
                <motion.div 
                  className="relative w-10 h-10 bg-white rounded-xl shadow-md shadow-[#a8ddfd]/30 overflow-hidden flex items-center justify-center"
                  whileHover={reduceMotion ? {} : {
                    boxShadow: "0 8px 24px rgba(214, 192, 254, 0.4)",
                    transition: springConfigs.gentle
                  }}
                >
                  {/* Logo Image - Original size, no crop */}
                  <div className="relative w-full h-full">
                    <Image
                      src="/assets/logo/logo.jpg"
                      alt="MyStory Logo"
                      fill
                      className="object-cover rounded-lg"
                      priority
                    />
                  </div>
                </motion.div>
              </motion.div>
              <motion.div 
                className="flex flex-col -space-y-0.5"
                variants={reduceMotion ? {} : navItemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.1 }}
              >
                <motion.span 
                  className={`text-xl font-semibold drop-shadow-md transition-all duration-500 ${
                    isInHeroSection 
                      ? 'text-white' 
                      : 'bg-gradient-to-r from-[#a8b1fc] via-[#d6c0fe] to-[#f3c9f9] bg-clip-text text-transparent'
                  }`}
                  whileHover={reduceMotion ? {} : {
                    scale: 1.02,
                    transition: springConfigs.gentle
                  }}
                >
                  MyStory
                </motion.span>
                <motion.span 
                  className={`text-[10px] font-medium tracking-wide drop-shadow transition-all duration-500 ${
                    isInHeroSection 
                      ? 'text-white/80' 
                      : 'text-gray-500'
                  }`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Đọc truyện hay
                </motion.span>
              </motion.div>
            </Link>
          </motion.div>

          {/* Search Bar - Enhanced with Framer Motion & Responsive Width */}
          <motion.div 
            className="flex-1 mx-6 hidden md:block"
            variants={reduceMotion ? {} : navItemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            style={{
              maxWidth: searchMaxWidth
            }}
          >
            <motion.div 
              className="relative group"
              variants={reduceMotion ? {} : searchBarVariants}
              animate={isSearchFocused ? "focus" : "blur"}
            >
              {/* Animated background glow */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-[#a8ddfd]/20 to-[#d6c0fe]/20 rounded-full blur-sm"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              
              <motion.input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="Tìm kiếm truyện..."
                className={`relative w-full pl-5 pr-12 py-2.5 bg-gradient-to-br from-[#a8ddfd]/10 via-[#addeff]/10 to-[#d6c0fe]/10 backdrop-blur-sm border border-[#d6c0fe]/30 rounded-full text-sm placeholder:text-[#a8b1fc]/60 focus:outline-none focus:border-[#a8b1fc]/50 focus:bg-white/95 transition-all duration-500 ${
                  isInHeroSection ? 'text-gray-900' : 'text-gray-700'
                }`}
                whileFocus={reduceMotion ? {} : {
                  boxShadow: "0 8px 32px rgba(168, 177, 252, 0.2)",
                  transition: { duration: 0.3 }
                }}
              />
              
              <motion.button 
                className={`absolute right-4 top-1/2 -translate-y-1/2 transition-all duration-500 ${
                  isInHeroSection 
                    ? 'text-white hover:text-white/80' 
                    : 'text-[#a8b1fc] hover:text-[#d6c0fe]'
                }`}
                whileHover={reduceMotion ? {} : { scale: 1.1 }}
                whileTap={reduceMotion ? {} : { scale: 0.9 }}
                transition={springConfigs.gentle}
              >
                <Search size={18} strokeWidth={2.5} />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Navigation Menu - Enhanced with Framer Motion */}
          <motion.nav 
            className="hidden lg:flex items-center space-x-1.5"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {navigationItems.map((item, index) => (
              <motion.div
                key={item.href}
                variants={reduceMotion ? {} : navItemVariants}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <Link href={item.href} className="relative block">
                  <motion.div
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-500 ${
                      isInHeroSection 
                        ? 'text-white hover:text-white/90' 
                        : 'text-gray-700 hover:text-[#a8b1fc]'
                    }`}
                    variants={reduceMotion ? {} : navItemVariants}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <span className="relative z-10">{item.label}</span>
                    
                    {/* Background glow effect */}
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-br from-[#a8ddfd]/20 via-[#d6c0fe]/20 to-[#f3c9f9]/20 rounded-full"
                      variants={reduceMotion ? {} : glowVariants}
                      initial="initial"
                      whileHover="hover"
                    />
                    
                    {/* Underline effect */}
                    <motion.div
                      className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${
                        isInHeroSection ? 'bg-white' : 'bg-[#a8b1fc]'
                      }`}
                      variants={reduceMotion ? {} : underlineVariants}
                      initial="initial"
                      whileHover="hover"
                    />
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.nav>

          {/* Right Section - Enhanced with Framer Motion */}
          <motion.div 
            className="flex items-center space-x-2.5 flex-shrink-0"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Mobile Search Icon */}
            <motion.button 
              className={`md:hidden w-9 h-9 flex items-center justify-center rounded-full transition-all duration-500 ${
                isInHeroSection 
                  ? 'text-white hover:bg-white/10' 
                  : 'text-[#a8b1fc] hover:bg-[#a8ddfd]/10'
              }`}
              variants={reduceMotion ? {} : navItemVariants}
              whileHover={reduceMotion ? {} : { scale: 1.1 }}
              whileTap={reduceMotion ? {} : { scale: 0.9 }}
              transition={springConfigs.gentle}
            >
              <Search size={19} strokeWidth={2.5} />
            </motion.button>

            {/* Premium Button - Enhanced Gradient Animation */}
            <motion.button
              className="hidden md:flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-[#a8b1fc] via-[#d6c0fe] to-[#f3c9f9] text-white font-semibold text-sm rounded-full shadow-lg shadow-[#d6c0fe]/30 transition-all duration-500"
              title="Nạp xu"
              variants={reduceMotion ? {} : buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              onClick={() => setIsLoading(!isLoading)}
            >
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, rotate: 360 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ 
                      rotate: { duration: 1, repeat: Infinity, ease: "linear" },
                      opacity: { duration: 0.2 },
                      scale: { duration: 0.2 }
                    }}
                    className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full"
                  />
                ) : (
                  <motion.svg 
                    key="icon"
                    className="w-4 h-4" 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
                  </motion.svg>
                )}
              </AnimatePresence>
              
              <motion.span
                animate={isLoading ? { opacity: 0.7 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                {isLoading ? 'Đang xử lý...' : 'Nạp xu'}
              </motion.span>
            </motion.button>

            {/* Chat Button - New Feature */}
            <motion.button
              className={`w-9 h-9 flex items-center justify-center rounded-full transition-all duration-500 relative ${
                isInHeroSection 
                  ? 'text-white hover:bg-white/10' 
                  : 'text-[#a8b1fc] hover:bg-[#a8ddfd]/10'
              }`}
              title="Chat"
              variants={reduceMotion ? {} : buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              onClick={() => window.location.href = '/chat'}
            >
              <MessageCircle size={20} strokeWidth={2.5} />
              {/* Notification badge */}
              <motion.span 
                className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#f3c9f9] to-[#d6c0fe] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={springConfigs.bouncy}
              >
                3
              </motion.span>
            </motion.button>

            {/* User Avatar - Enhanced with Hover Animation */}
            <motion.button
              className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#a8ddfd] via-[#c3bdfb] to-[#f3c9f9] flex items-center justify-center shadow-md shadow-[#a8ddfd]/30 ring-2 ring-white/80 transition-all duration-500"
              title="Tài khoản"
              variants={reduceMotion ? {} : buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
            >
              <motion.div
                whileHover={reduceMotion ? {} : { rotate: 10 }}
                transition={springConfigs.gentle}
              >
                <User size={18} className="text-white" strokeWidth={2.5} />
              </motion.div>
            </motion.button>

            {/* Mobile Menu Button - Animated Hamburger */}
            <motion.button 
              className={`lg:hidden w-9 h-9 flex flex-col items-center justify-center rounded-full transition-all duration-500 ${
                isInHeroSection 
                  ? 'text-white hover:bg-white/10' 
                  : 'text-[#a8b1fc] hover:bg-[#a8ddfd]/10'
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              variants={reduceMotion ? {} : navItemVariants}
              whileHover={reduceMotion ? {} : { scale: 1.1 }}
              whileTap={reduceMotion ? {} : { scale: 0.9 }}
              transition={springConfigs.gentle}
            >
              <motion.span
                className="w-5 h-0.5 bg-current block mb-1"
                variants={reduceMotion ? {} : hamburgerVariants.line1}
                animate={isMobileMenuOpen ? "open" : "closed"}
                transition={{ duration: 0.3, ease: easingCurves.smooth }}
              />
              <motion.span
                className="w-5 h-0.5 bg-current block mb-1"
                variants={reduceMotion ? {} : hamburgerVariants.line2}
                animate={isMobileMenuOpen ? "open" : "closed"}
                transition={{ duration: 0.3, ease: easingCurves.smooth }}
              />
              <motion.span
                className="w-5 h-0.5 bg-current block"
                variants={reduceMotion ? {} : hamburgerVariants.line3}
                animate={isMobileMenuOpen ? "open" : "closed"}
                transition={{ duration: 0.3, ease: easingCurves.smooth }}
              />
            </motion.button>
          </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            {/* Mobile Menu Panel */}
            <motion.div
              ref={mobileMenuRef}
              variants={reduceMotion ? {} : mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white z-50 lg:hidden shadow-2xl"
            >
              <div className="flex flex-col h-full">
                {/* Mobile Menu Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#a8ddfd] to-[#d6c0fe] rounded-xl flex items-center justify-center">
                      <Image
                        src="/assets/logo/logo.jpg"
                        alt="MyStory Logo"
                        width={24}
                        height={24}
                        className="rounded-lg"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold bg-gradient-to-r from-[#a8b1fc] to-[#d6c0fe] bg-clip-text text-transparent">
                        MyStory
                      </h3>
                      <p className="text-xs text-gray-500">Đọc truyện hay</p>
                    </div>
                  </div>
                  
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
                  >
                    <X size={20} />
                  </motion.button>
                </div>

                {/* Mobile Menu Items */}
                <motion.div 
                  className="flex-1 px-6 py-4 space-y-2"
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                >
                  {navigationItems.map((item, index) => (
                    <motion.div
                      key={item.href}
                      variants={reduceMotion ? {} : mobileMenuItemVariants}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gradient-to-r hover:from-[#a8ddfd]/10 hover:to-[#d6c0fe]/10 hover:text-[#a8b1fc] transition-all duration-300"
                      >
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Mobile Menu Footer */}
                <div className="p-6 border-t border-gray-100 space-y-3">
                  <motion.button
                    variants={reduceMotion ? {} : buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-[#a8b1fc] via-[#d6c0fe] to-[#f3c9f9] text-white font-semibold rounded-xl shadow-lg shadow-[#d6c0fe]/30"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
                    </svg>
                    <span>Nạp xu</span>
                  </motion.button>
                  
                  <motion.button
                    variants={reduceMotion ? {} : buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <User size={16} />
                    <span>Tài khoản</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
