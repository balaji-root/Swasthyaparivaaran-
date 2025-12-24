"use client";

import Link from 'next/link';
import { Heart, Shield, Clock, Mail, Github, Twitter, Linkedin } from 'lucide-react';

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: 'Tests', href: '/tests' },
      { name: 'AI Companion', href: '/companion' },
      { name: 'Resources', href: '/resources' },
      { name: 'About', href: '/about' },
    ],
    support: [
      { name: 'Help Center', href: '/help' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Contact Us', href: '/contact' },
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Blog', href: '/blog' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
    ],
  };

  const features = [
    {
      icon: Shield,
      title: 'Safe & Private',
      description: 'Your data is encrypted and secure',
    },
    {
      icon: Clock,
      title: '24/7 Available',
      description: 'Get support whenever you need it',
    },
    {
      icon: Heart,
      title: 'Evidence-Based',
      description: 'Clinically validated assessments',
    },
  ];

  return (
    <footer className="bg-gradient-to-b from-transparent to-[var(--bg-secondary)] border-t border-default mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 py-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="glass-card p-6 text-center hover-scale">
                <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-user">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-default mb-2">{feature.title}</h3>
                <p className="text-sm text-muted">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="divider my-8" />

        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 gradient-accent rounded-full flex items-center justify-center shadow-user">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-default">Swasthyaparivaaran</span>
            </div>
            <p className="text-sm text-muted mb-4 leading-relaxed">
              Your compassionate AI mental health companion. We're here to support your journey to better mental wellness.
            </p>
            {/* Social Links */}
            <div className="flex space-x-3">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="btn-icon w-10 h-10">
                <Twitter className="w-4 h-4 text-muted" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-icon w-10 h-10">
                <Github className="w-4 h-4 text-muted" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="btn-icon w-10 h-10">
                <Linkedin className="w-4 h-4 text-muted" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-default mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted hover:text-[var(--primary-teal)] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-semibold text-default mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted hover:text-[var(--primary-teal)] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-default mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted hover:text-[var(--primary-teal)] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="divider my-8" />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-muted text-center md:text-left">
            <p>© {currentYear} Swasthyaparivaaran. All rights reserved.</p>
            <p className="mt-1">Made with <Heart className="w-3 h-3 inline text-[var(--primary-teal)]" /> for mental health awareness</p>
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <Link href="/privacy" className="text-muted hover:text-[var(--primary-teal)] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-muted hover:text-[var(--primary-teal)] transition-colors">
              Terms
            </Link>
            <Link href="/contact" className="text-muted hover:text-[var(--primary-teal)] transition-colors flex items-center space-x-1">
              <Mail className="w-4 h-4" />
              <span>Contact</span>
            </Link>
          </div>
        </div>

        {/* Crisis Helpline Notice */}
        <div className="pb-8">
          <div className="glass-card p-4 border-l-4 border-[var(--primary-teal)]">
            <p className="text-sm text-default">
              <strong>If you're in crisis:</strong> This is not a crisis service. 
              Please call the National Suicide Prevention Lifeline at <strong>988</strong> or 
              contact your local emergency services.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
