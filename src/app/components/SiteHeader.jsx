"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, MessageCircle, FileText, BookOpen, Info, Heart, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import AuthButton from './AuthButton';

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Tests', href: '/tests-new', icon: FileText },
    { name: 'AI Companion', href: '/companion', icon: MessageCircle },
    { name: 'Resources', href: '/resources', icon: BookOpen },
    { name: 'About', href: '/about', icon: Info },
  ];

  const isActive = (href) => pathname === href;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo/Brand */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 gradient-accent rounded-full flex items-center justify-center shadow-user hover-scale animate-float">
              <Heart className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-xl md:text-2xl font-bold text-default leading-none mb-0.5">
                Swasthyaparivaaran
              </span>
              <span className="text-xs text-muted hidden sm:block leading-none">Your Mental Health Companion</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-2 px-3 lg:px-4 py-2 rounded-full transition-all duration-200 hover-lift ${
                    active
                      ? 'gradient-accent text-white shadow-user'
                      : 'text-muted hover:text-default hover:bg-[var(--bg-secondary)]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium text-sm lg:text-base">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Side Actions - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <AuthButton />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-default" />
              ) : (
                <Menu className="w-6 h-6 text-default" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Mobile Menu Panel */}
        <div 
          className={`fixed top-16 md:top-20 right-0 bottom-0 w-4/5 max-w-sm bg-[var(--bg-primary)] shadow-2xl transform transition-transform duration-300 ease-in-out z-50 md:hidden overflow-y-auto ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 space-y-6">
            {/* Mobile Navigation Links */}
            <nav className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                      active
                        ? 'gradient-accent text-white shadow-user'
                        : 'text-default hover:bg-[var(--bg-secondary)]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium text-base">{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="divider" />

            {/* Mobile Auth Button */}
            <div className="px-2">
              <AuthButton />
            </div>

            {/* Mobile App Info */}
            <div className="glass-card p-4 text-center">
              <Heart className="w-8 h-8 mx-auto mb-2 text-[var(--primary-teal)]" />
              <p className="text-xs text-muted">
                Your Mental Health Companion
              </p>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
