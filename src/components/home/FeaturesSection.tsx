'use client';

import Link from 'next/link';
import { Users, BookText, Award, TrendingUp } from 'lucide-react';

/**
 * Features Section - Highlight platform features
 */
export default function FeaturesSection() {
  const features = [
    {
      icon: <BookText className="w-8 h-8" />,
      title: 'Hàng ngàn truyện',
      description: 'Kho truyện đa dạng từ nhiều thể loại khác nhau',
      gradient: 'from-[#a8b1fc] to-[#d6c0fe]',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Cộng đồng sôi động',
      description: 'Kết nối với hàng ngàn độc giả và tác giả',
      gradient: 'from-[#addeff] to-[#a8ddfd]',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Sáng tác tự do',
      description: 'Chia sẻ và kiếm tiền từ tác phẩm của bạn',
      gradient: 'from-[#f3c9f9] to-[#d6c0fe]',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Cập nhật liên tục',
      description: 'Nội dung mới được cập nhật hàng ngày',
      gradient: 'from-[#c3bdfb] to-[#a8b1fc]',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#f3c9f9]/10">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#a8b1fc] via-[#d6c0fe] to-[#f3c9f9] bg-clip-text text-transparent mb-4">
            Tại sao chọn MyStory?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nền tảng đọc và sáng tác truyện toàn diện với nhiều tính năng vượt trội
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-[#d6c0fe]/30 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`}></div>

              {/* Icon */}
              <div className={`relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} text-white mb-6 shadow-lg shadow-${feature.gradient}/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="relative text-xl font-bold text-gray-800 mb-3 group-hover:text-[#a8b1fc] transition-colors duration-500">
                {feature.title}
              </h3>
              <p className="relative text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative corner */}
              <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#d6c0fe]/20 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link
            href="/categories"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-[#a8b1fc] via-[#d6c0fe] to-[#f3c9f9] hover:from-[#a8b1fc]/90 hover:via-[#d6c0fe]/90 hover:to-[#f3c9f9]/90 text-white font-bold text-lg rounded-full shadow-xl shadow-[#d6c0fe]/40 hover:shadow-2xl hover:shadow-[#f3c9f9]/50 transform hover:scale-105 active:scale-95 transition-all duration-500"
          >
            <span>Bắt đầu đọc ngay</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
