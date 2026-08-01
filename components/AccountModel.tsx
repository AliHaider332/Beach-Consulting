'use client';

import { useState, useEffect } from 'react';
import { X, Search, BookOpen, Settings } from 'lucide-react';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Product {
  id: string;
  title: string;
  icon: React.ReactNode;
}

export default function AccountModal({ isOpen, onClose }: AccountModalProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setIsVisible(true), 10);
      document.body.style.overflow = 'hidden';
    } else {
      setIsVisible(false);
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const products: Product[] = [
    {
      id: '1',
      title: 'Clear to Close',
      icon: <BookOpen className="w-5 h-5 text-[#1470af]" />,
    },
    {
      id: '2',
      title: 'Straight Line System',
      icon: <BookOpen className="w-5 h-5 text-[#1470af]" />,
    },
    {
      id: '3',
      title: 'VIP Rapid Sales Suite',
      icon: <BookOpen className="w-5 h-5 text-[#1470af]" />,
    },
    {
      id: '4',
      title: 'NEPQ Insurance Workshop',
      icon: <BookOpen className="w-5 h-5 text-[#1470af]" />,
    },
  ];

  if (!isOpen) return null;

  return (
    <>
      {/* Transparent overlay with blur background */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
        style={{ opacity: isVisible ? 1 : 0 }}
        onClick={handleClose}
      />

      {/* Slide-in panel from right */}
      <div
        className="fixed top-0 right-0 z-50 h-full w-full max-w-[480px] bg-white shadow-2xl transition-transform duration-300 ease-out overflow-y-auto flex flex-col"
        style={{
          transform: isVisible ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        {/* Header with title and close button */}
        <div className="sticky top-0 bg-white z-10 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-800">Digital Products</h2>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded-full transition cursor-pointer"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1470af]/20 focus:border-[#1470af] transition"
            />
          </div>
        </div>

        {/* Products List - Scrollable */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-1">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 rounded-lg transition cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1470af]/10 rounded-lg flex items-center justify-center">
                    {product.icon}
                  </div>
                  <span className="text-gray-700 font-medium group-hover:text-[#1470af] transition">
                    {product.title}
                  </span>
                </div>
                <button className="px-4 py-1.5 text-sm text-white bg-black hover:bg-gray-800 rounded-lg transition font-medium">
                  View
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 mx-6 flex-shrink-0"></div>

        {/* Account Settings Link - At Bottom */}
        <div className="p-4 flex-shrink-0">
          <a
            href="/account"
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition group w-full"
          >
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Settings className="w-5 h-5 text-gray-600" />
            </div>
            <span className="text-gray-700 font-medium group-hover:text-[#1470af] transition">
              Account Settings
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
