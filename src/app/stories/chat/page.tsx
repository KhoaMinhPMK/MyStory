'use client';

import { useState, useEffect } from 'react';
import { Story } from '@/types/story.types';
import { StoryService } from '@/services/story.service';
import StoryCard from '@/components/common/StoryCard';
import { MessageCircle, Loader2 } from 'lucide-react';

export default function ChatStoriesPage() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const storiesPerPage = 12;
  
  useEffect(() => {
    loadStories();
    loadCount();
  }, [currentPage]);
  
  const loadStories = async () => {
    setLoading(true);
    try {
      const data = await StoryService.getChatStories(storiesPerPage, currentPage);
      setStories(data);
    } catch (error) {
      console.error('Failed to load stories:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const loadCount = async () => {
    try {
      const count = await StoryService.getChatStoriesCount();
      setTotalCount(count);
    } catch (error) {
      console.error('Failed to load count:', error);
    }
  };
  
  const totalPages = Math.ceil(totalCount / storiesPerPage);
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#f8f9fe] pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#a8b1fc] to-[#d6c0fe] flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-[#a8b1fc] to-[#d6c0fe] bg-clip-text text-transparent">
              Truyện Chat
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Khám phá những câu chuyện được kể qua tin nhắn độc đáo và thú vị
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
            <span className="font-semibold text-gray-700">{totalCount}</span>
            truyện
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(storiesPerPage)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-2xl h-80 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Stories Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {stories.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-xl border border-gray-200 hover:border-[#a8b1fc] 
                           disabled:opacity-50 disabled:cursor-not-allowed transition-colors
                           text-gray-700 hover:text-[#a8b1fc] font-medium"
                >
                  Trước
                </button>
                
                <div className="flex gap-2">
                  {[...Array(totalPages)].map((_, i) => {
                    const page = i + 1;
                    // Show first, last, and pages around current
                    if (
                      page === 1 || 
                      page === totalPages || 
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`w-10 h-10 rounded-xl font-medium transition-all ${
                            currentPage === page
                              ? 'bg-gradient-to-br from-[#a8b1fc] to-[#d6c0fe] text-white shadow-lg shadow-purple-200'
                              : 'border border-gray-200 hover:border-[#a8b1fc] text-gray-700 hover:text-[#a8b1fc]'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    } else if (
                      page === currentPage - 2 || 
                      page === currentPage + 2
                    ) {
                      return <span key={page} className="w-10 h-10 flex items-center justify-center text-gray-400">...</span>;
                    }
                    return null;
                  })}
                </div>
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-xl border border-gray-200 hover:border-[#a8b1fc] 
                           disabled:opacity-50 disabled:cursor-not-allowed transition-colors
                           text-gray-700 hover:text-[#a8b1fc] font-medium"
                >
                  Sau
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && stories.length === 0 && (
              <div className="text-center py-20">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-10 h-10 text-gray-400" />
                </div>
                <p className="text-gray-500 text-lg">Chưa có truyện nào</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
