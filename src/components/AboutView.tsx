/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Award, Compass, Heart, GraduationCap, Server, Search, CheckCircle2, Shield, CalendarCheck, BookMarked, UserCheck } from 'lucide-react';
import { CMSContent } from '../types';

interface AboutViewProps {
  cmsData: CMSContent;
}

export default function AboutView({ cmsData }: AboutViewProps) {
  const milestones = [
    { year: "2012", title: "Inaugural Foundation", desc: "GR. Global Academy was established with a singular block of 120 primary class students and 8 pioneering educators." },
    { year: "2016", title: "CBSE Senior Affiliation", desc: "Formally affiliated up to Senior Secondary levels with advanced science stream, launching modern engineering modules." },
    { year: "2020", title: "STEM Technology Leap", desc: "Inaugurated multi-tier robotics design workspaces, STEM coding classes, and smart digital displays across all classrooms." },
    { year: "2024", title: "National Sports Shield Victory", desc: "Awarded 'Regional Academy of Excellence' under physical training and curricular hybrid integration guidelines." }
  ];

  const facultyMembers = [
    {
      name: "Dr. Arthur Pendelton",
      role: "Dean of Academic Affairs",
      education: "Ph.D. in Education (Harvard University)",
      avatarChar: "A",
      tag: "Academic Lead"
    },
    {
      name: "Prof. Sarah Jenkins",
      role: "Head of STEM & Science",
      education: "M.S. in Applied Robotics (MIT)",
      avatarChar: "S",
      tag: "Technology"
    },
    {
      name: "Mrs. Linda Martinez",
      role: "Head of Secondary Humanities",
      education: "M.A. in English Literature (Columbia)",
      avatarChar: "L",
      tag: "Languages"
    }
  ];

  const facilitiesList = [
    {
      title: "Smart STEM Coding Lab",
      desc: "Equipped with advanced Arduino programming microcontrollers, Raspberry Pi, 3D printers, and coding computers."
    },
    {
      title: "Digitalized Knowledge Library",
      desc: "More than 15,000 physical volumes, 3,000 science journals, and individual desktop search nodes for virtual books."
    },
    {
      title: "Science & Chemistry Labs",
      desc: "High-grade ventilation, chemical safety apparatus, individual micro-burners, and high-contrast digital microscope networks."
    },
    {
      title: "Intersports Athletics Court",
      desc: "Olympic-dimension tennis block, synthetic turf football fields, and indoor basketball courts with electronic scoreboard."
    }
  ];

  return (
    <div className="space-y-24 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left" id="about-us-view">
      {/* 1. Introductory Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-widest font-extrabold text-brand-gold-dark font-mono bg-brand-gold/10 px-3.5 py-1.5 rounded-sm border border-brand-gold/20 inline-block">
            WHO WE ARE
          </span>
          <h1 className="font-sans text-4xl font-extrabold text-brand-blue tracking-tight sm:text-5xl uppercase leading-tight">
            Shaping Leaders of the 21st Century
          </h1>
          <p className="text-stone-600 leading-relaxed font-sans text-base">
            For over a decade, **GR. Global Academy** has stood as a beacon of academic rigor, global moral values, and smart interactive education. Our campus integrates digital laboratories with creative arts, athletics, and deep mental focus to deliver an unparalleled, holistic student experience.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-white rounded-sm border-l-4 border-brand-gold shadow-sm flex items-start gap-3 border border-stone-100">
              <Compass className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <h3 className="font-sans font-bold text-sm uppercase text-brand-blue">Interactive Inquiry</h3>
                <p className="text-stone-500 text-xs font-sans mt-0.5">Prompting critical problem-solving habits in complex scenarios.</p>
              </div>
            </div>
            <div className="p-4 bg-white rounded-sm border-l-4 border-brand-gold shadow-sm flex items-start gap-3 border border-stone-100">
              <Shield className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <h3 className="font-sans font-bold text-sm uppercase text-brand-blue">Fortitude & Character</h3>
                <p className="text-stone-500 text-xs font-sans mt-0.5">Instilling moral commitment, humility, and leadership principles.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute top-0 right-0 bg-brand-gold w-full h-full rounded-sm translate-x-4 translate-y-4 -z-10 opacity-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=900" 
            alt="Academy Building" 
            className="w-full h-96 object-cover rounded-sm border-2 border-brand-blue shadow-xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* 2. Vision and Mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        <div className="bg-brand-blue text-white p-10 rounded-sm shadow-xl relative overflow-hidden border-l-4 border-brand-gold">
          <div className="absolute top-0 right-0 opacity-5">
            <Compass className="w-64 h-64 text-white" />
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-brand-gold text-white rounded-sm">
              <Award className="w-6 h-6" />
            </div>
            <h2 className="font-sans text-2xl font-bold tracking-tight text-white uppercase">
              Our Vision
            </h2>
          </div>
          <p className="text-stone-200 text-base leading-relaxed font-sans font-light">
            {cmsData.vision}
          </p>
        </div>

        <div className="bg-brand-gold-light p-10 rounded-sm shadow-sm border-t-8 border-brand-gold relative overflow-hidden text-brand-blue border border-brand-gold/20">
          <div className="absolute top-0 right-0 opacity-5">
            <Heart className="w-64 h-64 text-brand-blue" />
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-brand-blue text-brand-gold rounded-sm">
              <Heart className="w-6 h-6" />
            </div>
            <h2 className="font-sans text-2xl font-bold tracking-tight text-brand-blue uppercase">
              Our Mission
            </h2>
          </div>
          <p className="text-stone-700 text-base leading-relaxed font-sans">
            {cmsData.mission}
          </p>
        </div>
      </section>

      {/* 3. Message from the Principal */}
      <section className="bg-white rounded-sm border-t-8 border-brand-gold border-l-4 border-brand-blue p-8 sm:p-12 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 shrink-0 text-center">
            <div className="w-48 h-48 rounded-sm mx-auto bg-brand-blue border-4 border-brand-gold text-white font-sans text-6xl font-black flex items-center justify-center shadow-xl mb-4 relative overflow-hidden">
              <span className="relative z-10 text-brand-gold">ST</span>
              {/* Subtle background circles */}
              <div className="absolute inset-0 bg-[radial-gradient(#C5A022_1px,transparent_1px)] [background-size:12px_12px] opacity-20"></div>
            </div>
            <h3 className="font-sans text-lg font-bold text-brand-blue block uppercase tracking-tight">
              Dr. Susan Taylor
            </h3>
            <span className="text-sm font-mono text-brand-gold font-bold block uppercase tracking-wider">
              Principal, GR. Global Academy
            </span>
            <span className="text-xs text-stone-400 block mt-1">Class of Harvard Leadership Program</span>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-brand-blue tracking-tight flex items-center gap-2 uppercase">
              <BookMarked className="w-7 h-7 text-brand-gold shrink-0" /> Principal's Message
            </h2>
            <div className="text-stone-600 leading-relaxed font-sans text-sm sm:text-base space-y-4 whitespace-pre-wrap border-l-2 border-stone-200 pl-4">
              {cmsData.principalMessage}
            </div>
          </div>
        </div>
      </section>

      {/* 4. History Milestone Timeline */}
      <section className="space-y-12">
        <div className="max-w-2xl text-left space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-brand-gold-dark block">CHRONOLOGY</span>
          <h2 className="font-sans text-3xl font-extrabold text-brand-blue tracking-tight uppercase">Timeline of Academic Milestones</h2>
          <p className="text-stone-500 text-sm font-sans">The progressive roadmap charting our rapid transition from simple classrooms into an international benchmark educational center.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector Line in background */}
          <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-stone-200 hidden md:block -z-10"></div>
          {milestones.map((mil, idx) => (
            <div key={idx} className="bg-white p-6 rounded-sm border-t-4 border-brand-gold shadow-md relative group hover:border hover:border-brand-gold transition duration-300">
              <div className="w-12 h-12 rounded-sm bg-brand-blue text-brand-gold font-sans font-black text-lg flex items-center justify-center mb-4 transition-transform">
                {mil.year}
              </div>
              <h3 className="font-sans font-bold text-brand-blue text-base uppercase tracking-tight">
                {mil.title}
              </h3>
              <p className="text-xs text-stone-500 font-sans mt-2 leading-relaxed">
                {mil.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Key Leaders Faculty & Staff */}
      <section className="space-y-12">
        <div className="max-w-2xl text-left space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-brand-gold-dark block">STAFF PROFILES</span>
          <h2 className="font-sans text-3xl font-extrabold text-brand-blue tracking-tight uppercase">Expert Faculty & Subject Educators</h2>
          <p className="text-stone-500 text-sm font-sans">Our elite leadership steering rigorous student development across sciences, arts, and languages.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facultyMembers.map((fac, idx) => (
            <div key={idx} className="bg-white rounded-sm border-l-4 border-brand-gold border-t border-r border-b border-stone-200 p-6 flex flex-col justify-between hover:shadow-lg transition">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-sm bg-brand-gold/10 text-brand-gold-dark font-sans font-bold text-xl flex items-center justify-center border border-brand-gold/20 shrink-0">
                  {fac.avatarChar}
                </div>
                <div>
                  <h3 className="font-sans font-bold text-base text-brand-blue block uppercase tracking-tight">
                    {fac.name}
                  </h3>
                  <span className="text-xs text-stone-500 font-medium block">
                    {fac.role}
                  </span>
                  <span className="text-[11px] font-mono text-stone-400 block mt-1">
                    📖 {fac.education}
                  </span>
                </div>
              </div>
              <div className="pt-4 border-t border-stone-100 mt-6 flex justify-between items-center">
                <span className="text-[10px] font-mono bg-stone-100 px-2 py-0.5 rounded-sm font-bold text-stone-600 uppercase">
                  {fac.tag}
                </span>
                <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1 uppercase tracking-wide">
                  <UserCheck className="w-3.5 h-3.5" /> Certified Active
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Campus Infrastructure */}
      <section className="space-y-12 bg-white rounded-sm p-8 sm:p-12 border-t-8 border-brand-blue border-r border-b border-l border-stone-200">
        <div className="max-w-2xl text-left space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-brand-gold-dark block">CAMPUS BLUEPRINT</span>
          <h2 className="font-sans text-3xl font-extrabold text-brand-blue tracking-tight flex items-center gap-2 uppercase">
            <Server className="w-7 h-7 text-brand-gold" /> Modern Learning Infrastructure
          </h2>
          <p className="text-stone-500 text-sm font-sans">Our specialized state-of-the-art setups providing immersive learning environments for students.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {facilitiesList.map((fac, idx) => (
            <div key={idx} className="flex gap-4 items-start bg-stone-50 p-6 rounded-sm border border-stone-200 hover:bg-brand-gold-light/10 transition">
              <div className="p-3 bg-brand-blue rounded-sm text-brand-gold mt-1">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-extrabold text-base text-brand-blue uppercase tracking-tight">
                  {fac.title}
                </h3>
                <p className="text-sm text-stone-600 font-sans leading-relaxed">
                  {fac.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
