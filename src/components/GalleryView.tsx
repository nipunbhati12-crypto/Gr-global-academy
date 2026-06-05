/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GalleryItem } from '../types';
import { Grid, Image, Play, HelpCircle, Flame, Eye, X } from 'lucide-react';

interface GalleryViewProps {
  galleryItems: GalleryItem[];
}

export default function GalleryView({ galleryItems }: GalleryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Events' | 'Campus' | 'Sports' | 'Cultural'>('All');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const categories: ('All' | 'Events' | 'Campus' | 'Sports' | 'Cultural')[] = ['All', 'Events', 'Campus', 'Sports', 'Cultural'];

  const filteredItems = selectedCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const videoTutorials = [
    { title: "Virtual School Campus Tour 2026", duration: "4:12 Min", author: "Academy Media Wing", thumbnail: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=400", views: "1.2K Views" },
    { title: "Annual Day Choreography & Highlights", duration: "12:40 Min", author: "Performing Arts Dept", thumbnail: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&q=80&w=400", views: "940 Views"  }
  ];

  return (
    <div className="space-y-24 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left" id="gallery-root-view">
      {/* 1. Header Hero Panel */}
      <section className="bg-brand-blue text-white rounded-sm p-10 sm:p-14 relative overflow-hidden border-l-4 border-brand-gold shadow-xl">
        <div className="absolute top-0 right-0 opacity-10 bg-[radial-gradient(#C5A022_1px,transparent_1px)] [background-size:16px_16px] w-full h-full pointer-events-none"></div>
        <div className="max-w-3xl space-y-4 relative z-10">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-gold">
            MEDIA PORTFOLIO
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight uppercase">
            Campus Life & Event Galleries
          </h1>
          <p className="text-stone-300 font-sans leading-relaxed text-sm sm:text-base">
            Glimpse into life at GR. Global Academy. Explore cultural stages, scientific laboratories, sports victories, and interactive modern learning sessions.
          </p>
        </div>
      </section>

      {/* 2. Photo Albums and Categories Filters */}
      <section className="space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2 text-left">
            <span className="text-xs font-mono font-bold uppercase text-brand-gold-dark block underline decoration-brand-blue decoration-2 underline-offset-4">CATEGORIES</span>
            <h2 className="font-sans text-3xl font-extrabold text-brand-blue tracking-tight uppercase">Interactive Photo Gallery</h2>
          </div>

          {/* Filter List */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-brand-blue text-white border-brand-blue shadow-md'
                    : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              onClick={() => setActiveLightbox(item)}
              className="bg-white rounded-sm overflow-hidden shadow border-t-4 border-brand-gold border-r border-b border-l border-stone-150 group cursor-pointer hover:shadow-2xl transition duration-300"
            >
              <div className="h-64 relative overflow-hidden bg-stone-100 flex items-center justify-center">
                <img 
                  src={item.imageUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-blue/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="p-3 bg-white/25 backdrop-blur rounded-sm text-white border border-white/20 scale-90 group-hover:scale-100 transition duration-300">
                    <Eye className="w-6 h-6 text-brand-gold" />
                  </span>
                </div>
                <span className="absolute top-4 left-4 bg-brand-blue/95 border border-brand-gold/30 text-white font-mono text-[9px] font-bold px-2.5 py-1 uppercase rounded-sm tracking-widest">
                  {item.category}
                </span>
              </div>
              <div className="p-5 text-left">
                <h3 className="font-sans font-extrabold text-brand-blue block leading-tight text-base uppercase tracking-tight">
                  {item.title}
                </h3>
                <span className="text-xs text-stone-400 block mt-1">📅 Academic Year 2025-2026</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Simulated Video Gallery */}
      <section className="space-y-12">
        <div className="max-w-xl space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-brand-gold-dark block">CINEMATIC STAGE</span>
          <h2 className="font-sans text-3xl font-extrabold text-brand-blue tracking-tight uppercase">Featured School Videos & Tours</h2>
          <p className="text-stone-500 text-sm font-sans">Visual narratives highlighting our modern facilities, curriculum reviews, and cultural programs.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {videoTutorials.map((vid, idx) => (
            <div key={idx} className="bg-white rounded-sm p-4 border border-stone-200 shadow-md border-t-4 border-brand-blue flex flex-col sm:flex-row gap-6 hover:shadow-lg transition">
              <div className="h-44 sm:w-56 shrink-0 relative rounded-sm overflow-hidden bg-stone-100 select-none">
                <img 
                  src={vid.thumbnail} 
                  alt={vid.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <button 
                    onClick={() => alert(`Launching media stream: "${vid.title}"`)}
                    className="p-3 bg-brand-gold text-stone-900 rounded-sm shadow-xl transition-transform hover:scale-110 cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-stone-900 stroke-0" />
                  </button>
                </div>
                <span className="absolute bottom-2.5 right-2.5 bg-black/80 font-mono text-[9px] font-bold text-white px-2 py-0.5 rounded-sm leading-none">
                  {vid.duration}
                </span>
              </div>

              <div className="flex flex-col justify-between py-1 text-left">
                <div className="space-y-2">
                  <h3 className="font-sans font-extrabold text-base text-brand-blue leading-tight block uppercase tracking-tight">
                    {vid.title}
                  </h3>
                  <p className="text-xs text-stone-400 font-sans">
                    Produced by the <b>{vid.author}</b>
                  </p>
                </div>
                <div className="flex gap-4 items-center text-xs text-stone-500 font-mono pt-4 border-t border-stone-100">
                  <span>📈 {vid.views}</span>
                  <span>|</span>
                  <span>⭐ Verified Academic</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Lightbox Overlay Modal */}
      {activeLightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 select-none animate-fade-in" onClick={() => setActiveLightbox(null)}>
          <div className="relative max-w-4xl w-full bg-stone-900 rounded-3xl overflow-hidden border border-white/10 text-left" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setActiveLightbox(null)}
              className="absolute top-4 right-4 p-2 bg-black/50 text-stone-300 hover:text-white rounded-full border border-white/10 hover:bg-black/95 transition z-10 focus:outline-none"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="aspect-video max-h-[70vh] bg-stone-950">
              <img 
                src={activeLightbox.imageUrl} 
                alt={activeLightbox.title} 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="p-6 bg-brand-blue border-t border-white/5 space-y-2">
              <div className="flex items-center gap-2">
                <span className="bg-brand-gold text-brand-blue text-[9px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded">
                  {activeLightbox.category}
                </span>
                <span className="text-[11px] text-stone-400 font-mono">📅 Academic Session 2026</span>
              </div>
              <h3 className="font-display text-lg font-extrabold text-white">
                {activeLightbox.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
