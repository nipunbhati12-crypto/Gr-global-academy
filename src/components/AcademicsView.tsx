/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CalendarCheck, BookOpen, Layers, Award, ShieldAlert, Sparkles, AlertCircle, FileSpreadsheet, Search } from 'lucide-react';

interface ExamResult {
  rollNo: string;
  name: string;
  class: string;
  science: number;
  math: number;
  english: number;
  humanities: number;
  totalPercentage: number;
  status: 'Pass' | 'Fail' | 'Distinctive';
}

export default function AcademicsView() {
  const [userRoll, setUserRoll] = useState('');
  const [selectedClass, setSelectedClass] = useState('Senior Secondary (Class XII)');
  const [activeSearchResult, setActiveSearchResult] = useState<ExamResult | null>(null);
  const [checkedSearch, setCheckedSearch] = useState(false);

  // High-fidelity Mock transcripts available for interactive experience
  const mockResultsDatabase: Record<string, ExamResult> = {
    "GR202601": { rollNo: "GR202601", name: "Alexander Smith", class: "Senior Secondary (Class XII)", science: 94, math: 98, english: 92, humanities: 90, totalPercentage: 93.5, status: 'Distinctive' },
    "GR202602": { rollNo: "GR202602", name: "Siddharth Sharma", class: "Senior Secondary (Class XII)", science: 96, math: 99, english: 88, humanities: 95, totalPercentage: 94.5, status: 'Distinctive' },
    "GR202603": { rollNo: "GR202603", name: "Isabella Garcia", class: "Secondary (Class X)", science: 89, math: 91, english: 95, humanities: 93, totalPercentage: 92.0, status: 'Distinctive' },
    "GR202604": { rollNo: "GR202604", name: "David Chen", class: "Secondary (Class X)", science: 81, math: 85, english: 80, humanities: 78, totalPercentage: 81.0, status: 'Pass' }
  };

  const handleResultSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedCode = userRoll.trim().toUpperCase();
    const matching = mockResultsDatabase[formattedCode];
    if (matching && matching.class === selectedClass) {
      setActiveSearchResult(matching);
    } else {
      setActiveSearchResult(null);
    }
    setCheckedSearch(true);
  };

  const calendarEvents = [
    { date: "July 12, 2026", title: "First Quarterly Formative Appraisals", desc: "Standard classroom evaluations checking mathematics & scientific critical reasoning." },
    { date: "August 15, 2026", title: "Independence Day & Cultural Enactment", desc: "Special morning assembly with vocal choir songs and historical stage drama presentations." },
    { date: "September 24, 2026", title: "Mid-Term Examinations Commences", desc: "Traditional exhaustive assessments checking full term curriculum understandings." },
    { date: "October 10, 2026", title: "Annual Science & STEM Exhibition", desc: "Student team robotics displays, working engine blueprints, and ecological solutions." }
  ];

  const gradingScales = [
    { range: "91% – 100%", grade: "A1", desc: "Outstanding execution, exceptional reasoning skills" },
    { range: "81% – 90%", grade: "A2", desc: "Excellent understanding, deep subject comprehension" },
    { range: "71% – 80%", grade: "B1", desc: "Very Good mastery of material, sound application" },
    { range: "61% – 70%", grade: "B2", desc: "Good conceptual clarity, consistent homework delivery" },
    { range: "51% – 60%", grade: "C1", desc: "Average output, needs focus in science/math blocks" }
  ];

  const syllabusStreams = [
    {
      title: "Science & STEM Stream (Senior)",
      subjects: "Physics, Chemistry, Advanced Mathematics, Computer Coding (Python) & Biology"
    },
    {
      title: "Commerce & Finance (Senior)",
      subjects: "Accountancy, Business Administration, Microeconomics, Entrepreneurship & Informatics"
    },
    {
      title: "Humanities & Design",
      subjects: "Political Systems, Global History, Applied Psychology, Sociology & English Core"
    }
  ];

  return (
    <div className="space-y-24 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left" id="academics-view">
      {/* 1. Header Hero section */}
      <section className="bg-brand-blue text-white rounded-sm p-10 sm:p-14 relative overflow-hidden border-l-4 border-brand-gold shadow-xl">
        <div className="absolute top-0 right-0 opacity-10 bg-[radial-gradient(#C5A022_1px,transparent_1px)] [background-size:16px_16px] w-full h-full pointer-events-none"></div>
        <div className="max-w-3xl space-y-4 relative z-10">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-gold">
            ACADEMIC RIGOR
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight uppercase">
            Curriculum Overview & Educational Programs
          </h1>
          <p className="text-stone-300 font-sans leading-relaxed text-sm sm:text-base">
            Our curriculum model, certified under the CBSE framework, incorporates deep problem-solving inquiry and advanced digital learning tools, empowering students to challenge conventional boundaries and prepare for competitive global careers.
          </p>
        </div>
      </section>

      {/* 2. Syllabus Streams & Subject Blocks */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-4 space-y-6">
          <span className="text-xs uppercase tracking-widest font-extrabold text-brand-gold-dark border-l-4 border-brand-gold pl-3 block">
            DEPARTMENTS
          </span>
          <h2 className="font-sans text-3xl font-extrabold text-brand-blue tracking-tight uppercase">
            Subjects & Disciplinary Pathways
          </h2>
          <p className="text-stone-600 font-sans text-sm sm:text-base leading-relaxed">
            We divide classical secondary education into three highly intensive Streams. Each stream incorporates dedicated laboratory hours, coding workflows, and periodic field trips.
          </p>
          <div className="bg-brand-gold-light/40 p-5 rounded-sm border-l-4 border-brand-gold border-t border-r border-b border-brand-gold/15 text-xs text-brand-blue-light/85 font-mono">
            💡 **Curricular Focus**: Traditional CBSE core books paired with modern technical workflows, including programming logic and research-level term papers.
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4">
          {syllabusStreams.map((st, idx) => (
            <div key={idx} className="bg-white p-6 rounded-sm border-t-4 border-brand-gold border-r border-b border-l border-stone-150 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-brand-blue rounded-sm text-brand-gold shrink-0 mt-0.5 shadow-sm">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-extrabold text-base text-brand-blue uppercase tracking-tight">
                  {st.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed font-sans">
                  <span className="font-bold text-brand-gold-dark font-sans text-xs uppercase tracking-wider block mb-1">Subjects included:</span> 
                  {st.subjects}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Interactive Student Results section */}
      <section className="bg-brand-gold-light/35 border-l-4 border-brand-gold border-t border-r border-b border-brand-gold/15 rounded-sm p-8 sm:p-12 shadow-sm text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="bg-brand-gold/25 text-brand-blue-light text-[10px] font-mono font-bold tracking-wider px-3 py-1.5 rounded-sm uppercase inline-block">
              PORTAL TRIAL
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-black text-brand-blue tracking-tight uppercase">
              Interactive Board Results Checker
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed font-sans">
              Verify outstanding board accomplishments instantly. Use the official demonstration credentials to check simulated transcripts:
            </p>
            <div className="bg-white/80 p-4 rounded-sm border-l-2 border-brand-gold border-t border-r border-b border-brand-gold/10 font-mono text-xs text-stone-600 space-y-1.5 shadow-inner">
              <p className="font-bold text-brand-blue-light uppercase tracking-wider">💡 Demo Roll Numbers (Class XII):</p>
              <p>• <b>GR202601</b> (Alexander Smith)</p>
              <p>• <b>GR202602</b> (Siddharth Sharma)</p>
              <p className="font-bold text-brand-blue-light mt-2 uppercase tracking-wider">💡 Class X Roll Numbers:</p>
              <p>• <b>GR202603</b> (Isabella Garcia)</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-sm border-t-4 border-brand-blue border-r border-b border-l border-stone-200 shadow-xl space-y-6">
            <form onSubmit={handleResultSearch} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                    Class Category
                  </label>
                  <select 
                    value={selectedClass} 
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue"
                  >
                    <option>Secondary (Class X)</option>
                    <option>Senior Secondary (Class XII)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                    Student Roll Number
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. GR202602" 
                    value={userRoll}
                    onChange={(e) => setUserRoll(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue uppercase placeholder:normal-case font-mono font-semibold"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-brand-blue text-white font-bold rounded-sm shadow-md hover:bg-brand-blue-light border-none transition flex justify-center items-center gap-2 cursor-pointer uppercase text-xs tracking-wider"
              >
                <Search className="w-4 h-4 text-brand-gold" />
                Find Student Marksheet
              </button>
            </form>

            {/* Displaying Search Result */}
            {checkedSearch && (
              <div className="border-t border-stone-200 pt-6 animate-fade-in text-left">
                {activeSearchResult ? (
                  <div className="space-y-4 bg-brand-gold-light/20 p-5 rounded-sm border-l-4 border-brand-gold border-t border-r border-b border-brand-gold/15">
                    <div className="flex justify-between items-center flex-wrap gap-2">
                      <div>
                        <h4 className="font-sans font-extrabold text-base text-brand-blue uppercase">
                          {activeSearchResult.name}
                        </h4>
                        <span className="text-xs text-stone-500 font-mono">Roll: {activeSearchResult.rollNo} | {activeSearchResult.class}</span>
                      </div>
                      <span className={`text-[10px] font-bold font-mono px-3 py-1 rounded-sm uppercase ${
                        activeSearchResult.status === 'Distinctive' ? 'bg-amber-100 text-amber-700 border border-amber-300' : 'bg-emerald-100 text-emerald-700 border border-emerald-300'
                      }`}>
                        🎓 {activeSearchResult.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2 border-t border-stone-200/50 font-mono text-center">
                      <div className="bg-white p-2.5 rounded-sm border-l-2 border-brand-gold border-t border-r border-b border-stone-200">
                        <span className="text-[10px] text-stone-400 block font-sans">MATHEMATICS</span>
                        <span className="text-lg font-bold text-brand-blue">{activeSearchResult.math}/100</span>
                      </div>
                      <div className="bg-white p-2.5 rounded-sm border-l-2 border-brand-gold border-t border-r border-b border-stone-200">
                        <span className="text-[10px] text-stone-400 block font-sans">SCIENCE</span>
                        <span className="text-lg font-bold text-brand-blue">{activeSearchResult.science}/100</span>
                      </div>
                      <div className="bg-white p-2.5 rounded-sm border-l-2 border-brand-gold border-t border-r border-b border-stone-200">
                        <span className="text-[10px] text-stone-400 block font-sans">ENGLISH</span>
                        <span className="text-lg font-bold text-brand-blue">{activeSearchResult.english}/100</span>
                      </div>
                      <div className="bg-white p-2.5 rounded-sm border-l-2 border-brand-gold border-t border-r border-b border-stone-200">
                        <span className="text-[10px] text-stone-400 block font-sans">HUMANITIES</span>
                        <span className="text-lg font-bold text-brand-blue">{activeSearchResult.humanities}/100</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm font-bold pt-2 border-t border-stone-200/50">
                      <span className="text-stone-500 font-sans uppercase text-[11px] tracking-wider">Aggregate Score Percentage:</span>
                      <span className="text-brand-blue text-base font-mono">{activeSearchResult.totalPercentage}%</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-rose-50 border-l-4 border-rose-500 text-rose-700 text-xs rounded-sm flex items-center gap-2.5 border-t border-r border-b border-rose-300">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>No matching student Roll Number found under the selected class. Please make sure class matches exactly. (Try using "GR202602" or "GR202603")</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Academic Calendar Schedule timeline */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5 text-left space-y-6">
          <span className="text-xs uppercase tracking-widest font-extrabold text-brand-gold-dark border-l-4 border-brand-gold pl-3 block">
            TIMETABLE & DIARY
          </span>
          <h2 className="font-sans text-3xl font-extrabold text-brand-blue tracking-tight uppercase">
            Comprehensive Academic Calendar
          </h2>
          <p className="text-stone-600 font-sans leading-relaxed text-sm sm:text-base">
            Keep track of standard holidays, annual celebrations, quarterly examiner reviews, and upcoming project exhibition timings. Download links are simulated for parents.
          </p>
          <div className="p-4 bg-stone-100 rounded-sm border-l-4 border-emerald-600 border-t border-r border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileSpreadsheet className="w-8 h-8 text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-sans font-bold text-sm text-brand-blue uppercase tracking-tight">Calendar-2026.pdf</h4>
                <span className="text-xs text-stone-400 font-mono">Size: 4.8 MB | Public</span>
              </div>
            </div>
            <button
              onClick={() => alert('Simulated File Download Accomplished successfully!')}
              className="px-4 py-2.5 bg-brand-blue hover:bg-brand-blue-light border-none text-white text-xs font-bold rounded-sm uppercase tracking-wider transition cursor-pointer"
            >
              Get PDF
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          {calendarEvents.map((evt, idx) => (
            <div key={idx} className="bg-white p-5 rounded-sm border-t-4 border-brand-gold border-r border-b border-l border-stone-150 shadow-sm flex gap-4 text-left">
              <div className="text-center shrink-0 w-24 border-r border-stone-250 pr-4 flex flex-col justify-center">
                <span className="block font-sans text-[10px] text-stone-400 uppercase font-black tracking-widest mb-1">2026</span>
                <span className="block font-sans text-xs font-bold text-brand-gold-dark leading-tight uppercase">{evt.date.split(',')[0]}</span>
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-base text-brand-blue uppercase tracking-tight">
                  {evt.title}
                </h3>
                <p className="text-xs text-stone-500 font-sans leading-relaxed">
                  {evt.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Examination Guidelines & Scales */}
      <section className="bg-white rounded-sm border-t-8 border-brand-blue border-r border-b border-l border-stone-200 p-8 sm:p-12 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-widest font-extrabold text-brand-gold-dark block">
              ASSESSMENT FRAMEWORK
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-brand-blue tracking-tight leading-tight uppercase">
              Honest Grading Scales & Promotion Systems
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed font-sans">
              Assessments are split into periodic Formative quizzes (40%) and Summative term trials (60%). Incomplete assignments and attendance less than 75% require specialized review.
            </p>
            <div className="p-4 bg-rose-50 text-rose-800 text-xs rounded-sm flex items-start gap-2.5 border-l-4 border-rose-500 border-t border-r border-b border-rose-250">
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <span><b>Attendance Rule:</b> Attendance is marked electronically. Students failing the minimum attendance limit will be barred from examinations.</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {gradingScales.map((scale, idx) => (
              <div key={idx} className="flex justify-between items-center p-3.5 bg-stone-50 rounded-sm border-l-4 border-brand-blue border-t border-r border-b border-stone-200 text-left hover:bg-stone-100/50 transition duration-300">
                <div className="space-y-0.5">
                  <span className="font-sans font-bold text-sm text-brand-blue">{scale.range}</span>
                  <p className="text-xs text-stone-400 font-sans">{scale.desc}</p>
                </div>
                <span className="font-mono bg-brand-blue text-brand-gold border border-brand-gold/20 font-bold px-3 py-1 rounded-sm text-xs select-none">
                  {scale.grade}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
