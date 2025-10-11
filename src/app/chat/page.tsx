'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Smile, Paperclip, MoreVertical, Phone, Video, Search, ArrowLeft, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'other';
  timestamp: string;
  avatar?: string;
}

interface Chat {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
}

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState<number | null>(1);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Xin chào! Bạn có thích truyện vừa đọc không?', sender: 'other', timestamp: '10:30', avatar: '/assets/logo/logo.jpg' },
    { id: 2, text: 'Rất hay! Tôi đang đọc tiếp phần 2', sender: 'user', timestamp: '10:32' },
    { id: 3, text: 'Phần 2 còn hay hơn đấy! Có twist rất bất ngờ', sender: 'other', timestamp: '10:33', avatar: '/assets/logo/logo.jpg' },
    { id: 4, text: 'Wow, tôi rất mong chờ!', sender: 'user', timestamp: '10:35' },
  ]);

  const [chats] = useState<Chat[]>([
    { id: 1, name: 'Nguyễn Văn A', avatar: '/assets/logo/logo.jpg', lastMessage: 'Phần 2 còn hay hơn đấy!', timestamp: '10:33', unread: 3, online: true },
    { id: 2, name: 'Trần Thị B', avatar: '/assets/logo/logo.jpg', lastMessage: 'Cảm ơn bạn đã chia sẻ', timestamp: 'Hôm qua', unread: 0, online: false },
    { id: 3, name: 'Lê Văn C', avatar: '/assets/logo/logo.jpg', lastMessage: 'Bạn đọc truyện gì thế?', timestamp: '2 ngày', unread: 1, online: true },
    { id: 4, name: 'Phạm Thị D', avatar: '/assets/logo/logo.jpg', lastMessage: 'Hẹn gặp lại nhé!', timestamp: '3 ngày', unread: 0, online: false },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        text: message,
        sender: 'user',
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const selectedChatData = chats.find(chat => chat.id === selectedChat);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#a8ddfd]/10 via-white to-[#f3c9f9]/10 pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
          style={{ height: 'calc(100vh - 140px)' }}
        >
          <div className="flex h-full">
            {/* Sidebar - Danh sách chat */}
            <motion.div
              className="w-full md:w-80 border-r border-gray-100 flex flex-col"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {/* Header Sidebar */}
              <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-[#a8ddfd]/5 to-[#f3c9f9]/5">
                <div className="flex items-center justify-between mb-4">
                  <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-[#a8b1fc] transition-colors">
                    <ArrowLeft size={20} />
                    <span className="font-medium">Quay lại</span>
                  </Link>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-[#a8b1fc] to-[#f3c9f9] bg-clip-text text-transparent">
                    Chat
                  </h1>
                </div>
                
                {/* Search */}
                <div className="relative">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm cuộc trò chuyện..."
                    className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#a8b1fc] transition-all"
                  />
                </div>
              </div>

              {/* Danh sách chat */}
              <div className="flex-1 overflow-y-auto">
                {chats.map((chat) => (
                  <motion.button
                    key={chat.id}
                    onClick={() => setSelectedChat(chat.id)}
                    className={`w-full p-4 flex items-start space-x-3 hover:bg-gray-50 transition-all ${
                      selectedChat === chat.id ? 'bg-gradient-to-r from-[#a8ddfd]/10 to-[#f3c9f9]/10 border-l-4 border-[#a8b1fc]' : ''
                    }`}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#a8ddfd] to-[#f3c9f9] p-0.5">
                        <div className="w-full h-full rounded-full bg-white p-0.5">
                          <Image
                            src={chat.avatar}
                            alt={chat.name}
                            width={44}
                            height={44}
                            className="rounded-full object-cover"
                          />
                        </div>
                      </div>
                      {chat.online && (
                        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></span>
                      )}
                    </div>
                    
                    <div className="flex-1 text-left min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-gray-900 truncate">{chat.name}</h3>
                        <span className="text-xs text-gray-500 flex-shrink-0 ml-2">{chat.timestamp}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-600 truncate flex-1">{chat.lastMessage}</p>
                        {chat.unread > 0 && (
                          <span className="ml-2 px-2 py-0.5 bg-gradient-to-r from-[#a8b1fc] to-[#f3c9f9] text-white text-xs font-bold rounded-full flex-shrink-0">
                            {chat.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Main Chat Area */}
            {selectedChatData ? (
              <motion.div
                className="flex-1 flex flex-col"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-[#a8ddfd]/5 to-[#f3c9f9]/5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#a8ddfd] to-[#f3c9f9] p-0.5">
                          <div className="w-full h-full rounded-full bg-white p-0.5">
                            <Image
                              src={selectedChatData.avatar}
                              alt={selectedChatData.name}
                              width={36}
                              height={36}
                              className="rounded-full object-cover"
                            />
                          </div>
                        </div>
                        {selectedChatData.online && (
                          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
                        )}
                      </div>
                      <div>
                        <h2 className="font-semibold text-gray-900">{selectedChatData.name}</h2>
                        <p className="text-xs text-gray-500">
                          {selectedChatData.online ? 'Đang hoạt động' : 'Không hoạt động'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <motion.button
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Phone size={20} className="text-[#a8b1fc]" />
                      </motion.button>
                      <motion.button
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Video size={20} className="text-[#a8b1fc]" />
                      </motion.button>
                      <motion.button
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <MoreVertical size={20} className="text-gray-600" />
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-br from-gray-50/50 to-white">
                  <AnimatePresence>
                    {messages.map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`flex items-end space-x-2 max-w-[70%] ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                          {msg.sender === 'other' && msg.avatar && (
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#a8ddfd] to-[#f3c9f9] p-0.5 flex-shrink-0">
                              <Image
                                src={msg.avatar}
                                alt="Avatar"
                                width={28}
                                height={28}
                                className="rounded-full object-cover"
                              />
                            </div>
                          )}
                          <div>
                            <motion.div
                              className={`px-4 py-2.5 rounded-2xl ${
                                msg.sender === 'user'
                                  ? 'bg-gradient-to-r from-[#a8b1fc] to-[#f3c9f9] text-white'
                                  : 'bg-white border border-gray-200 text-gray-800'
                              }`}
                              whileHover={{ scale: 1.02 }}
                            >
                              <p className="text-sm">{msg.text}</p>
                            </motion.div>
                            <p className={`text-xs text-gray-500 mt-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                              {msg.timestamp}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-gray-100 bg-white">
                  <div className="flex items-end space-x-3">
                    <motion.button
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Paperclip size={20} className="text-gray-600" />
                    </motion.button>

                    <div className="flex-1 relative">
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Nhập tin nhắn..."
                        rows={1}
                        className="w-full px-4 py-3 pr-12 bg-gray-100 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:border-[#a8b1fc] focus:bg-white transition-all resize-none"
                        style={{ minHeight: '44px', maxHeight: '120px' }}
                      />
                      <motion.button
                        className="absolute right-2 bottom-2 p-1.5 hover:bg-gray-200 rounded-full transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Smile size={18} className="text-gray-600" />
                      </motion.button>
                    </div>

                    <motion.button
                      onClick={handleSendMessage}
                      className="p-3 bg-gradient-to-r from-[#a8b1fc] to-[#f3c9f9] text-white rounded-full shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={!message.trim()}
                    >
                      <Send size={20} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#a8ddfd] to-[#f3c9f9] flex items-center justify-center">
                    <MessageCircle size={40} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Chọn một cuộc trò chuyện</h3>
                  <p className="text-gray-600">Chọn từ danh sách bên trái để bắt đầu chat</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
