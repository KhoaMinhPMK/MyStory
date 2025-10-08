'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Search, User } from 'lucide-react';
import Image from 'next/image';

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

  useEffect(() => {
    const handleScroll = () => {
      // Hero section height is approximately 600-800px
      const heroHeight = 600;
      const scrollPosition = window.scrollY;
      
      // If scroll position is less than hero height, we're in hero section
      setIsInHeroSection(scrollPosition < heroHeight);
    };

    // Add scroll listener
    window.addEventListener('scroll', handleScroll);
    
    // Check initial position
    handleScroll();

    // Cleanup
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { label: 'Chủ Đề', href: '/topics' },
    { label: 'Thể loại', href: '/categories' },
    { label: 'Lịch Đăng', href: '/schedule' },
    { label: 'Đọc Chung', href: '/community' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <div className="max-w-7xl mx-auto bg-white/40 backdrop-blur-xl rounded-full border border-white/30 shadow-2xl shadow-black/10 supports-[backdrop-filter]:bg-white/30">
        <div className="px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
          {/* Logo - Custom Image with Shape */}
          <Link href="/" className="flex items-center space-x-2.5 flex-shrink-0 group">
            <div className="relative">
              {/* White rounded square background with shadow */}
              <div className="relative w-10 h-10 bg-white rounded-xl shadow-md shadow-[#a8ddfd]/30 group-hover:shadow-lg group-hover:shadow-[#d6c0fe]/40 transition-all duration-500 overflow-hidden group-hover:scale-105 flex items-center justify-center">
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
              </div>
            </div>
            <div className="flex flex-col -space-y-0.5">
              <span className={`text-xl font-semibold drop-shadow-md transition-all duration-500 ${
                isInHeroSection 
                  ? 'text-white' 
                  : 'bg-gradient-to-r from-[#a8b1fc] via-[#d6c0fe] to-[#f3c9f9] bg-clip-text text-transparent'
              }`}>
                MyStory
              </span>
              <span className={`text-[10px] font-medium tracking-wide drop-shadow transition-all duration-500 ${
                isInHeroSection 
                  ? 'text-white/80' 
                  : 'text-gray-500'
              }`}>
                Đọc truyện hay
              </span>
            </div>
          </Link>

          {/* Search Bar - iOS Style Glass Morphism */}
          <div className="flex-1 max-w-lg mx-6 hidden md:block">
            <div className={`relative transition-all duration-500 ease-out ${isSearchFocused ? 'scale-[1.02]' : ''}`}>
              <div className="absolute inset-0 bg-gradient-to-r from-[#a8ddfd]/20 to-[#d6c0fe]/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="Tìm kiếm truyện..."
                className={`relative w-full pl-5 pr-12 py-2.5 bg-gradient-to-br from-[#a8ddfd]/10 via-[#addeff]/10 to-[#d6c0fe]/10 backdrop-blur-sm border border-[#d6c0fe]/30 rounded-full text-sm placeholder:text-[#a8b1fc]/60 focus:outline-none focus:border-[#a8b1fc]/50 focus:bg-white/95 focus:shadow-lg focus:shadow-[#a8ddfd]/20 transition-all duration-500 ${
                  isInHeroSection ? 'text-gray-900' : 'text-gray-700'
                }`}
              />
              <button className={`absolute right-4 top-1/2 -translate-y-1/2 transition-all duration-500 ${
                isInHeroSection 
                  ? 'text-white hover:text-white/80' 
                  : 'text-[#a8b1fc] hover:text-[#d6c0fe]'
              }`}>
                <Search size={18} strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* Navigation Menu - iOS Style Pills */}
          <nav className="hidden lg:flex items-center space-x-1.5">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-full hover:bg-gradient-to-br hover:from-[#a8ddfd]/10 hover:to-[#d6c0fe]/10 transition-all duration-500 group ${
                  isInHeroSection 
                    ? 'text-white hover:text-white/90' 
                    : 'text-gray-700 hover:text-[#a8b1fc]'
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                <div className="absolute inset-0 bg-gradient-to-br from-[#a8ddfd]/20 via-[#d6c0fe]/20 to-[#f3c9f9]/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Link>
            ))}
          </nav>

          {/* Right Section - iOS Style Buttons */}
          <div className="flex items-center space-x-2.5 flex-shrink-0">
            {/* Mobile Search Icon */}
            <button className={`md:hidden w-9 h-9 flex items-center justify-center rounded-full transition-all duration-500 ${
              isInHeroSection 
                ? 'text-white hover:bg-white/10' 
                : 'text-[#a8b1fc] hover:bg-[#a8ddfd]/10'
            }`}>
              <Search size={19} strokeWidth={2.5} />
            </button>

            {/* Premium Button - iOS Style Gradient */}
            <button
              className="hidden md:flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-[#a8b1fc] via-[#d6c0fe] to-[#f3c9f9] hover:from-[#a8b1fc]/90 hover:via-[#d6c0fe]/90 hover:to-[#f3c9f9]/90 text-white font-semibold text-sm rounded-full shadow-lg shadow-[#d6c0fe]/30 hover:shadow-xl hover:shadow-[#f3c9f9]/40 transform hover:scale-105 active:scale-95 transition-all duration-500"
              title="Nạp xu"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
              </svg>
              <span>Nạp xu</span>
            </button>

            {/* User Avatar - iOS Style */}
            <button
              className="relative w-9 h-9 rounded-full bg-gradient-to-br from-[#a8ddfd] via-[#c3bdfb] to-[#f3c9f9] flex items-center justify-center shadow-md shadow-[#a8ddfd]/30 hover:shadow-lg hover:shadow-[#d6c0fe]/40 hover:scale-110 active:scale-95 transition-all duration-500 ring-2 ring-white/80"
              title="Tài khoản"
            >
              <User size={18} className="text-white" strokeWidth={2.5} />
            </button>

            {/* Mobile Menu Button - iOS Style */}
            <button className={`lg:hidden w-9 h-9 flex items-center justify-center rounded-full transition-all duration-500 ${
              isInHeroSection 
                ? 'text-white hover:bg-white/10' 
                : 'text-[#a8b1fc] hover:bg-[#a8ddfd]/10'
            }`}>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
        </div>
      </div>
    </header>
  );
}
