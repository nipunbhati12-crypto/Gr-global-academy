/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GraduationCap, ShieldAlert, LogOut, Menu, X, Settings2, Sparkles, Database } from 'lucide-react';
import { AdminUser } from '../types';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  adminUser: AdminUser | null;
  onSignOut: () => void;
}

export default function Navbar({ currentView, setCurrentView, adminUser, onSignOut }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'academics', label: 'Academics' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (viewId: string) => {
    setCurrentView(viewId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-brand-blue text-white shadow-xl border-b-4 border-brand-gold" id="main-navigation">
      {/* Top Banner */}
      <div className="bg-brand-blue-light/50 border-b border-brand-gold/10 text-xs py-2 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-stone-300">
            <span>📞 Call Us: +1 (555) 732-2300</span>
            <span className="hidden sm:inline">|</span>
            <span>✉️ admissions@grglobal.edu</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-brand-gold text-white font-bold px-3 py-1 rounded-sm text-[10px] uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Admissions Open 2026-27
            </span>
            <div className="flex items-center gap-1 text-[11px] text-brand-gold font-mono">
              <Database className="w-3 h-3" />
              <span>Cloud Ready</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Crest */}
          <div className="flex items-center">
            <button 
              id="logo-button"
              onClick={() => handleNavClick('home')} 
              className="flex items-center gap-3 group text-left focus:outline-none"
            >
              <div className="bg-brand-gold p-2 rounded-sm shadow-md border border-white/10 transition-transform duration-300 group-hover:scale-105">
                <GraduationCap className="h-7 w-7 text-brand-blue" />
              </div>
              <div className="flex flex-col">
                <span className="block font-sans text-lg font-bold tracking-wider text-white leading-none">
                  GR. GLOBAL
                </span>
                <span className="block text-brand-gold text-[10px] tracking-[0.2em] font-semibold">
                  ACADEMY
                </span>
              </div>
            </button>
          </div>

          {/* New Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:bg-white/5 cursor-pointer ${
                    isActive 
                      ? 'text-brand-gold border-b-2 border-brand-gold'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Admin Control Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {adminUser ? (
              <div className="flex items-center gap-3 bg-white/10 border border-brand-gold/35 rounded-sm p-1.5 pl-3">
                <div className="text-right">
                  <div className="text-xs font-bold text-stone-100">{adminUser.name}</div>
                  <div className="text-[10px] font-mono text-brand-gold">{adminUser.role}</div>
                </div>
                <button 
                  id="nav-admin-dashboard"
                  onClick={() => handleNavClick('admin')}
                  className={`p-2 rounded-sm transition-all ${
                    currentView === 'admin' 
                      ? 'bg-brand-gold text-brand-blue' 
                      : 'text-stone-300 hover:bg-white/10 hover:text-white'
                  }`}
                  title="Admin Dashboard"
                >
                  <Settings2 className="w-4 h-4" />
                </button>
                <button 
                  id="nav-logout-button"
                  onClick={onSignOut}
                  className="p-2 rounded-sm text-rose-400 hover:bg-rose-500/15 hover:text-rose-300 transition-all border border-transparent hover:border-rose-500/30"
                  title="Sign Out Admin"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                id="nav-admin-portal-login"
                onClick={() => handleNavClick('admin')}
                className={`px-5 py-2.5 bg-brand-gold hover:bg-brand-gold-dark text-white rounded-sm font-bold text-xs uppercase tracking-wider flex items-center gap-2 border-none transition-colors cursor-pointer shadow-sm`}
              >
                <Settings2 className="h-4 w-4" />
                Admin Portal
              </button>
            )}
          </div>

          {/* Responsive Menu Button (Mobile) */}
          <div className="flex items-center lg:hidden">
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-stone-300 hover:text-white p-2 rounded-lg hover:bg-white/10 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-blue-light border-t border-brand-gold/20 shadow-2xl transition duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left block px-4 py-3 rounded-sm text-sm uppercase tracking-wider font-bold transition-colors ${
                    isActive 
                      ? 'bg-white/10 text-brand-gold border-l-4 border-brand-gold' 
                      : 'text-stone-200 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-4 pb-4 border-t border-stone-800 px-4">
            {adminUser ? (
              <div className="flex items-center justify-between bg-stone-900/40 p-3 rounded-sm border border-brand-gold/25">
                <div>
                  <div className="text-sm font-bold text-stone-100">{adminUser.name}</div>
                  <div className="text-xs font-mono text-brand-gold">{adminUser.role}</div>
                </div>
                <div className="flex gap-2">
                  <button 
                    id="mobile-nav-admin"
                    onClick={() => handleNavClick('admin')}
                    className="p-3 bg-brand-gold text-white rounded-sm"
                  >
                    <Settings2 className="w-5 h-5" />
                  </button>
                  <button 
                    id="mobile-nav-logout"
                    onClick={() => {
                      onSignOut();
                      setMobileMenuOpen(false);
                    }}
                    className="p-3 bg-rose-500/10 text-rose-400 rounded-sm hover:bg-rose-500/20"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                id="mobile-nav-admin-login"
                onClick={() => handleNavClick('admin')}
                className="w-full py-3 bg-brand-gold text-white font-bold rounded-sm flex items-center justify-center gap-2 uppercase text-xs tracking-wider border-none"
              >
                <Settings2 className="h-5 w-5" />
                Admin Dashboard Login
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
