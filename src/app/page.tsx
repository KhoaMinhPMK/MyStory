import HeroSection from '@/components/home/HeroSection';
import FeaturedSection from '@/components/home/FeaturedSection';
import ChatStoriesSection from '@/components/home/ChatStoriesSection';
import ShortStoriesSection from '@/components/home/ShortStoriesSection';
import RecommendedSection from '@/components/home/RecommendedSection';
import FeaturesSection from '@/components/home/FeaturesSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section with Background Image */}
      <HeroSection />

      {/* Featured Stories Section */}
      <FeaturedSection />

      {/* Chat Stories Section */}
      <ChatStoriesSection />

      {/* Short Stories Section */}
      <ShortStoriesSection />

      {/* Recommended Section */}
      <RecommendedSection />

      {/* Features Section */}
      <FeaturesSection />
    </main>
  );
}
