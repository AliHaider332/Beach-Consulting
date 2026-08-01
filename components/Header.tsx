'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import AccountModal from '@/components/AccountModel';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const pathname = usePathname();
  const isAboutPage = pathname === '/about';
  const isApplyPage = pathname === '/apply' || pathname === '/apply/';
  const router = useRouter();

  return (
    <>
      {/* Header on Top */}
      <header
        className={
          'absolute top-0 left-0 w-full z-50 transition-all duration-300 bg-transparent py-4 md:py-6'
        }
      >
        <nav
          className={`flex justify-between items-center max-w-7xl mx-auto px-6 md:px-12 ${
            isAboutPage ? 'text-black' : 'text-white'
          }`}
        >
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold tracking-tight">YOUR LOGO</span>
          </div>

          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex items-center space-x-1">
            <li>
              <Link href="/about" className="px-4 py-2 font-medium">
                Our Mission
              </Link>
            </li>
            <li>
              <button
                onClick={() => setIsAccountModalOpen(true)}
                className="px-4 py-2 font-medium cursor-pointer hover:text-opacity-80 transition"
              >
                Account
              </button>
            </li>
            <li>
              <button
                className={`ml-2 px-6 py-2.5 rounded-sm hover:scale-105 cursor-pointer ${
                  isApplyPage
                    ? 'text-secondary bg-white'
                    : 'bg-secondary hover:bg-secondary-hover active:bg-secondary-active text-white'
                }`}
                onClick={() => {
                  router.push('/apply');
                }}
              >
                Apply
              </button>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-white/10 rounded-lg transition cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu />
          </button>
        </nav>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-40 md:hidden bg-white overflow-y-auto">
            {/* Header with close button */}
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <span className="text-xl font-bold text-gray-800">YOUR LOGO</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-800 p-2 hover:bg-gray-100 rounded-lg transition cursor-pointer"
              >
                <X />
              </button>
            </div>

            {/* Links centered with animation */}
            <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-8 px-6">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  router.push('/about');
                }}
                className="text-3xl text-gray-800 hover:text-secondary-hover transition font-medium transform hover:scale-110 duration-200"
              >
                Our Mission
              </button>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsAccountModalOpen(true);
                }}
                className="text-3xl text-gray-800 hover:text-secondary-hover transition font-medium transform hover:scale-110 duration-200"
              >
                Account
              </button>
            </div>

            {/* Button at bottom with gradient */}
            <div className="absolute bottom-0 left-0 right-0 p-6 pb-8 bg-linear-to-t from-white via-white to-transparent">
              <button
                className="w-full px-6 py-4 bg-secondary hover:bg-secondary-hover active:bg-secondary-active text-white rounded-sm text-lg hover:scale-[1.02] cursor-pointer"
                onClick={() => {
                  router.push('/apply');
                }}
              >
                Apply
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Account Modal */}
      <AccountModal isOpen={isAccountModalOpen} onClose={() => setIsAccountModalOpen(false)} />
    </>
  );
};

export default Header;
