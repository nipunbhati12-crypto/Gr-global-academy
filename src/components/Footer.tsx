/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, ArrowRight } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
}

export default function Footer({ setCurrentView }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (viewId: string) => {
    setCurrentView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-blue text-stone-300 border-t-4 border-brand-gold relative" id="school-footer">
      {/* Decorative Gold overlay edge */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-gold via-white/50 to-brand-gold"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-brand-gold to-brand-gold-dark p-2 rounded-sm shadow-md">
                <GraduationCap className="h-6 w-6 text-brand-blue" />
              </div>
              <span className="font-sans text-xl font-black tracking-tight text-white uppercase">
                GR. GLOBAL ACADEMY
              </span>
            </div>
            <p className="text-sm leading-relaxed text-stone-400">
              Nurturing international-caliber innovative minds, character fortitude, and smart leadership since inception. Join hands for a futuristic student-centric educational pathway.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#facebook" className="p-2 rounded-sm bg-white/5 border border-white/5 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-blue text-stone-300 transition" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#twitter" className="p-2 rounded-sm bg-white/5 border border-white/5 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-blue text-stone-300 transition" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#instagram" className="p-2 rounded-sm bg-white/5 border border-white/5 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-blue text-stone-300 transition" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#youtube" className="p-2 rounded-sm bg-white/5 border border-white/5 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-blue text-stone-300 transition" aria-label="Youtube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="font-sans text-white font-bold text-base tracking-wide mb-5 uppercase border-b border-white/10 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'about', label: 'School Overview & History' },
                { id: 'academics', label: 'Curricular Overviews' },
                { id: 'admissions', label: 'Apply for Admissions' },
                { id: 'gallery', label: 'Campus Media Gallery' },
                { id: 'contact', label: 'Get in Touch' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="flex items-center gap-2 text-stone-400 hover:text-brand-gold text-left transition group cursor-pointer focus:outline-none"
                  >
                    <ArrowRight className="w-3 h-3 text-brand-gold/60 transition-transform group-hover:translate-x-1" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Academics & Info */}
          <div>
            <h3 className="font-sans text-white font-bold text-base tracking-wide mb-5 uppercase border-b border-white/10 pb-2">
              Academics
            </h3>
            <ul className="space-y-3 text-sm text-stone-400">
              <li>• CBSE Integrated Global Standards</li>
              <li>• STEM Coding & Smart Robotics Labs</li>
              <li>• Senior Secondary Board Disciplines</li>
              <li>• Advanced Sports Training Systems</li>
              <li>• Performing Cultural & Fine Arts</li>
              <li>• Annual Scholarship Fellowships</li>
            </ul>
          </div>

          {/* Column 4: Contact & Support */}
          <div>
            <h3 className="font-sans text-white font-bold text-base tracking-wide mb-5 uppercase border-b border-white/10 pb-2">
              School Hours & Info
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-stone-400">
                  742 Education Parkway, Metropolis, NY 10023
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-stone-400">+1 (555) 732-2300</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                <span className="text-stone-400">admissions@grglobal.edu</span>
              </li>
              <li className="bg-white/5 p-3 rounded-sm block border-l-2 border-brand-gold border-t border-r border-b border-white/5 text-stone-400">
                <span className="block font-bold text-stone-200 text-xs">School Hours:</span>
                <span className="text-xs block">Mon – Fri: 8:00 AM – 3:30 PM</span>
                <span className="text-xs block">Sat (Half-Day): 8:00 AM – 12:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Brand Copyright & Affiliation Info */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500 font-mono">
          <div>
            &copy; {currentYear} GR. Global Academy. All rights reserved.
          </div>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-stone-400">Privacy Policy</a>
            <span>|</span>
            <a href="#terms" className="hover:text-stone-400">Terms of Use</a>
            <span>|</span>
            <a href="#affiliation" className="hover:text-stone-400">Affiliation: CBSE / NY-Reg #2843</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
