/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Award, Users, BookOpen, Calendar, ArrowRight, Star, Quote, ArrowUpRight, CheckCircle2, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { CMSContent, NewsEvent } from '../types';

interface HomeViewProps {
  cmsData: CMSContent;
  newsEvents: NewsEvent[];
  setCurrentView: (view: string) => void;
}

export default function HomeView({ cmsData, newsEvents, setCurrentView }: HomeViewProps) {
  // Take top 3 announcements for homepage brief list
  const activeFeatures = [
    {
      icon: <Users className="w-6 h-6 text-brand-blue" />,
      title: "Experienced Faculty",
      desc: "Nurturing learning via highly certified subject educators with a average of 11+ years in classroom pedagogy."
    },
    {
      icon: <BookOpen className="w-6 h-6 text-brand-blue" />,
      title: "Modern Classrooms",
      desc: "Interactive smartboard panels, ergonomic spacing, and clean ventilated environments for optimal focus."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-brand-blue" />,
      title: "Smart Learning",
      desc: "Fully equipped computer programming workspaces, robotics hubs, and state-of-the-art hybrid laboratories."
    },
    {
      icon: <Award className="w-6 h-6 text-brand-blue" />,
      title: "Sports & Creativity",
      desc: "Olympic-dimension tennis, running tracks, swimming coaching, and robust traditional art classrooms."
    }
  ];

  const statBadges = [
    { number: "100%", label: "College Admission Rate" },
    { number: "15:1", label: "Student-Teacher Ratio" },
    { number: "25+", label: "Interschool Sports Laurels" },
    { number: "12+", label: "Global Academic Alliances" }
  ];

  const parentReviews = [
    {
      quote: "GR. Global Academy has changed my son's approach to learning completely. He looks forward to the Robotics lab and his teachers are outstandingly supportive.",
      author: "Samantha Harris",
      role: "Parent of Class VIII Student",
      stars: 5
    },
    {
      quote: "The principal's personal oversight and the advanced integrated curriculum helped my daughter score high in regional board contests while playing varsity basketball.",
      author: "Marcus Vance",
      role: "Parent of Class XII Valedictorian",
      stars: 5
    }
  ];

  return (
    <div className="space-y-24 pb-20 animate-fade-in" id="homepage-root">
      {/* 1. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-brand-blue text-white overflow-hidden py-16 px-4 md:px-8">
        {/* Background Image Overlay with soft radial dark blur */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1920" 
            alt="GR Global Academy Main Building" 
            className="w-full h-full object-cover opacity-25 object-center scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue via-brand-blue/95 to-transparent"></div>
          {/* Subtle gold grid/dots overlay */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c5a880_1px,transparent_1px)] [background-size:16px_16px]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 border-l-4 border-brand-gold px-3.5 py-2 rounded-sm text-xs font-mono font-bold tracking-wider text-brand-gold">
              ACCREDITED & AFFILIATED ACADEMY
            </div>

            <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight text-white mb-6">
              {cmsData.heroHeadline}
            </h1>

            <p className="text-stone-300 font-sans text-base sm:text-lg leading-relaxed max-w-2xl">
              {cmsData.heroSubheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                id="hero-apply-btn"
                onClick={() => setCurrentView('admissions')}
                className="px-8 py-4 bg-brand-gold hover:bg-brand-gold-dark text-white font-bold rounded-sm text-center shadow-md transition-colors flex items-center justify-center gap-2 group cursor-pointer uppercase text-xs tracking-wider border-none"
              >
                Apply for Admission
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                id="hero-contact-btn"
                onClick={() => {
                  setCurrentView('contact');
                  setTimeout(() => {
                    document.getElementById('inquiry-form-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="px-8 py-4 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold rounded-sm text-center transition-colors flex items-center justify-center gap-2 cursor-pointer uppercase text-xs tracking-wider"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Quick Notice Board Side Panel */}
          <div className="lg:col-span-5 bg-white p-8 space-y-6 text-left shadow-2xl border-t-8 border-brand-gold rounded-sm text-stone-800">
            <div className="flex justify-between items-center border-b border-stone-100 pb-4">
              <h2 className="font-sans font-bold text-lg text-brand-blue uppercase tracking-tight">
                Latest Announcements
              </h2>
              <span className="text-[10px] font-mono font-bold bg-brand-gold/10 text-brand-gold border border-brand-gold/30 px-2.5 py-1 rounded-sm">
                LIVE STATUS
              </span>
            </div>

            <div className="space-y-4">
              {newsEvents.slice(0, 2).map((item) => (
                <div key={item.id} className="group hover:bg-stone-50 p-3 rounded-sm transition border border-transparent hover:border-stone-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-sm ${
                      item.type === 'Event' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}>
                      {item.type}
                    </span>
                    <span className="text-xs text-stone-400 font-mono font-bold">{item.date}</span>
                  </div>
                  <h3 className="text-sm font-bold text-brand-blue group-hover:text-[#A3851C] transition duration-200">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 line-clamp-1 mt-1 font-sans">
                    {item.content}
                  </p>
                </div>
              ))}
            </div>

            <button
              id="noticeboard-more-btn"
              onClick={() => setCurrentView('gallery')}
              className="w-full py-3 bg-brand-blue hover:bg-brand-blue-light border-none rounded-sm text-center text-xs font-bold text-stone-100 uppercase tracking-widest transition flex items-center justify-center gap-1 cursor-pointer shadow-sm"
            >
              Examine School Gallery <ArrowUpRight className="w-4 h-4 text-brand-gold" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. About School Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-brand-gold rounded-none"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-brand-blue rounded-none"></div>
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800" 
              alt="Academy Students Learning in Modern Space" 
              className="w-full h-96 object-cover rounded-sm border border-stone-200 shadow-md relative z-10"
              referrerPolicy="no-referrer"
            />
            {/* Hover floating badge */}
            <div className="absolute top-8 right-8 z-20 bg-brand-blue text-white p-4 rounded-sm shadow-xl border-t-4 border-brand-gold text-center text-xs tracking-wider">
              <span className="block font-sans text-2xl font-black text-brand-gold">ESTD</span>
              <span className="font-mono text-[10px] font-bold">YEAR 2012</span>
            </div>
          </div>

          <div className="lg:col-span-7 text-left space-y-6">
            <span className="text-xs uppercase tracking-widest font-extrabold text-brand-blue-light border-l-4 border-brand-gold pl-3 block">
              Global Standard Educational Pedagogy
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-blue leading-tight uppercase">
              Excellence Redefined: Welcome to GR. Global Academy
            </h2>
            <p className="text-stone-600 leading-relaxed font-sans text-base">
              {cmsData.aboutText}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs font-bold uppercase tracking-wider text-brand-blue-light font-sans">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                <span>Dual English/Advanced Co-curriculars</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                <span>Certified CBSE Academic Syllabus</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                <span>Custom Micro-Learning Classrooms</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                <span>Full-Spectrum Athletic Gymnasium</span>
              </div>
            </div>

            <div className="pt-6">
              <button
                id="about-learn-more-btn"
                onClick={() => setCurrentView('about')}
                className="px-6 py-4 bg-brand-blue text-white font-bold rounded-sm transition-all hover:bg-brand-blue-light hover:shadow-lg inline-flex items-center gap-2 group cursor-pointer uppercase text-xs tracking-widest border-none"
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-brand-gold" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us */}
      <section className="bg-brand-gold-light py-20 border-y border-brand-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-brand-gold-dark px-3 py-1 bg-white/60 rounded-sm border border-brand-gold/10">
              SCHOOL PRINCIPLES & PILLARS
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-brand-blue tracking-tight uppercase">
              Why Parents Trust GR. Global Academy
            </h2>
            <p className="text-sm sm:text-base text-stone-600">
              We cultivate a dynamic and holistic academic, character, and innovative model focused completely around individual potential and global values.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            {activeFeatures.map((feat, idx) => (
              <div key={idx} className="bg-white p-7 rounded-sm shadow-md border-t-4 border-brand-gold relative group hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 rounded-sm bg-brand-gold-light flex items-center justify-center mb-6 group-hover:bg-brand-gold transition duration-300">
                  {feat.icon}
                </div>
                <h3 className="font-sans font-extrabold text-lg text-brand-blue mb-3 uppercase tracking-tight">
                  {feat.title}
                </h3>
                <p className="text-sm text-stone-500 leading-relaxed font-sans">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Achievements Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="max-w-2xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest font-extrabold text-brand-gold-dark border-b-2 border-brand-gold/30 pb-1">
            STATISTICAL EXCELLENCE
          </span>
          <h2 className="font-sans text-3xl font-extrabold tracking-tight text-brand-blue sm:text-4xl uppercase">
            A Legacy of Scholastic Honors
          </h2>
          <p className="text-stone-500 text-sm sm:text-base font-sans">
            Our numbers tell the story of consistent execution, passionate teachers, and student excellence year-over-year.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statBadges.map((badge, idx) => (
            <div key={idx} className="bg-brand-blue text-white p-8 rounded-sm shadow-lg relative overflow-hidden border-l-4 border-brand-gold">
              <div className="absolute right-0 bottom-0 opacity-5">
                <GraduationCap className="w-32 h-32 text-white" />
              </div>
              <span className="block font-sans text-4xl sm:text-5xl font-black text-brand-gold mb-2">
                {badge.number}
              </span>
              <span className="block font-sans text-xs sm:text-sm text-stone-300 font-bold uppercase tracking-wide">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Latest News & Events preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12 text-left">
          <div className="space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-gold-dark bg-brand-gold/10 border border-brand-gold/20 px-3 py-1 rounded-full">
              LIVE BROADCAST
            </span>
            <h2 className="font-display text-3xl font-extrabold text-brand-blue tracking-tight">
              Academy News & Activities
            </h2>
          </div>
          <button
            id="news-all-link-btn"
            onClick={() => setCurrentView('gallery')}
            className="text-sm font-bold text-brand-blue hover:text-brand-gold flex items-center gap-1 group pb-1 border-b border-stone-300 hover:border-brand-gold cursor-pointer"
          >
            Explore Interactive Gallery <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {newsEvents.slice(0, 3).map((item) => (
            <article key={item.id} className="bg-white rounded-sm overflow-hidden shadow-md hover:shadow-xl transition border border-stone-200/50 flex flex-col hover:-translate-y-1">
              <div className="h-56 overflow-hidden relative">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <span className={`absolute top-4 left-4 text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-sm shadow ${
                  item.type === 'Event' ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'
                }`}>
                  {item.type}
                </span>
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between border-t-4 border-brand-gold">
                <div className="space-y-2">
                  <span className="text-xs text-stone-400 font-mono font-bold block">
                    📅 Date: {item.date}
                  </span>
                  <h3 className="font-sans text-base font-extrabold text-brand-blue uppercase tracking-tight leading-tight block">
                    {item.title}
                  </h3>
                  <p className="text-sm text-stone-500 line-clamp-3 leading-relaxed font-sans">
                    {item.content}
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-100 mt-2">
                  <span className="text-xs font-bold text-brand-blue hover:text-brand-gold flex items-center gap-1">
                    Academic Post <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="bg-brand-blue text-white py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 opacity-10 font-serif text-[180px] leading-none text-brand-gold pointer-events-none pr-8">
          ”
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12 relative z-10">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-mono font-bold text-brand-gold tracking-widest uppercase">
              COMMUNITY VOICE
            </span>
            <h2 className="font-sans text-3xl font-extrabold tracking-tight sm:text-4xl text-white uppercase">
              Words From Our School Families
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-5xl mx-auto">
            {parentReviews.map((review, idx) => (
              <div key={idx} className="bg-white/5 border-l-4 border-brand-gold p-8 rounded-sm relative backdrop-blur-md flex flex-col justify-between space-y-6">
                <Quote className="w-8 h-8 text-brand-gold/60" />
                <p className="text-stone-200 text-sm sm:text-base leading-relaxed italic font-sans">
                  "{review.quote}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-10 h-10 rounded-sm bg-brand-gold text-white font-bold flex items-center justify-center text-sm font-sans shrink-0 border border-brand-gold">
                    {review.author[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{review.author}</h4>
                    <span className="text-xs text-brand-gold block">{review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
