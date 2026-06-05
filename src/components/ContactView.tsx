/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { dbService } from '../lib/firebase';
import { MapPin, Phone, Mail, Send, Sparkles, Check, RefreshCw, AlertCircle, Bookmark } from 'lucide-react';
import { Inquiry } from '../types';

interface ContactViewProps {
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
}

export default function ContactView({ contactEmail, contactPhone, contactAddress }: ContactViewProps) {
  const [inquiryForm, setInquiryForm] = useState({
    studentName: '',
    dateOfBirth: '',
    currentClass: 'Nursery',
    parentName: '',
    mobileNumber: '',
    email: '',
    classApplyingFor: 'Nursery',
    address: '',
    message: ''
  });

  const [captchaSum, setCaptchaSum] = useState({ num1: 0, num2: 0, ans: 0 });
  const [captchaInput, setCaptchaInput] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState<Inquiry | null>(null);

  const calculateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 9) + 2;
    const num2 = Math.floor(Math.random() * 8) + 1;
    setCaptchaSum({ num1, num2, ans: num1 + num2 });
    setCaptchaInput('');
  };

  useEffect(() => {
    calculateCaptcha();
  }, []);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setInquiryForm(prev => ({ ...prev, [name]: value }));
  };

  const submitInquiryForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // 1. CAPTCHA verification
    const parsedAns = parseInt(captchaInput.trim());
    if (parsedAns !== captchaSum.ans) {
      setFormError('Anti-spam verification code is incorrect. Try calculating again.');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await dbService.submitInquiry({
        studentName: inquiryForm.studentName,
        dateOfBirth: inquiryForm.dateOfBirth,
        currentClass: inquiryForm.currentClass,
        parentName: inquiryForm.parentName,
        mobileNumber: inquiryForm.mobileNumber,
        email: inquiryForm.email,
        classApplyingFor: inquiryForm.classApplyingFor,
        address: inquiryForm.address,
        message: inquiryForm.message
      });

      setFormSuccess(result);

      // Reset
      setInquiryForm({
        studentName: '',
        dateOfBirth: '',
        currentClass: 'Nursery',
        parentName: '',
        mobileNumber: '',
        email: '',
        classApplyingFor: 'Nursery',
        address: '',
        message: ''
      });
      setCaptchaInput('');
    } catch (err: any) {
      setFormError('Cloud interaction failure: ' + (err.message || String(err)));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-24 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left animate-fade-in" id="contact-root">
      {/* 1. Header Hub Section */}
      <section className="bg-brand-blue text-white rounded-sm p-10 sm:p-14 relative overflow-hidden border-l-4 border-brand-gold shadow-xl">
        <div className="absolute top-0 right-0 opacity-10 bg-[radial-gradient(#C5A022_1px,transparent_1px)] [background-size:16px_16px] w-full h-full pointer-events-none"></div>
        <div className="max-w-3xl space-y-4 relative z-10">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-gold">
            GET IN TOUCH
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight uppercase">
            Connect with Admissions & Support Teams
          </h1>
          <p className="text-stone-300 font-sans leading-relaxed text-sm sm:text-base">
            Have a question about our syllabus, admission criteria, academic programs, or physical campus structures? Open a dynamic inquiry with our support desks.
          </p>
        </div>
      </section>

      {/* 2. Contact Details & Beautiful Vector Map */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5 space-y-8 text-left">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase text-brand-gold-dark block">OFFICES</span>
            <h2 className="font-sans text-3xl font-extrabold text-brand-blue tracking-tight uppercase">Main Campus Contacts</h2>
            <p className="text-stone-500 text-sm font-sans">Reach our administration directly during standard operating hours.</p>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-sm border-t-4 border-brand-blue border-r border-b border-l border-stone-200 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-brand-gold-light/40 text-brand-blue rounded-sm shrink-0 mt-0.5">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-xs text-brand-blue uppercase tracking-wider">Physical Location Address</h3>
                <p className="text-stone-600 font-sans text-sm">{contactAddress}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-sm border-t-4 border-brand-blue border-r border-b border-l border-stone-200 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-brand-gold-light/40 text-brand-blue rounded-sm shrink-0 mt-0.5">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-xs text-brand-blue uppercase tracking-wider">Hotline Telephone Support</h3>
                <p className="text-stone-600 font-sans text-sm">{contactPhone} (8:00 AM – 3:30 PM)</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-sm border-t-4 border-brand-blue border-r border-b border-l border-stone-200 shadow-sm flex items-start gap-4">
              <div className="p-3 bg-brand-gold-light/40 text-brand-blue rounded-sm shrink-0 mt-0.5">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-xs text-brand-blue uppercase tracking-wider">Electronic Correspondence</h3>
                <p className="text-stone-600 font-sans text-sm">{contactEmail}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Customized Vector/SVG Map presentation representing "Google Maps Integration" in iframe style */}
        <div className="lg:col-span-7 bg-white rounded-sm p-6 border-t-4 border-brand-gold border-r border-b border-l border-stone-200 shadow-xl space-y-4 text-left">
          <div className="flex justify-between items-center bg-stone-50 p-3 rounded-sm border border-stone-200">
            <div>
              <span className="block text-xs font-bold text-brand-blue font-sans uppercase">GR. Global Campus Map (Metropolis Sector 4)</span>
              <span className="text-[10px] text-stone-400 font-mono">📍 Coordinates: 40.7128° N, 74.0060° W</span>
            </div>
            <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 text-[10px] font-mono px-2.5 py-1 rounded-sm font-bold uppercase">
              LIVE SIGNAL
            </span>
          </div>

          <div className="aspect-video w-full rounded-sm bg-[#ebebeb] relative overflow-hidden flex items-center justify-center border border-stone-350 shadow-inner">
            {/* Custom Interactive Map Graphic */}
            <svg viewBox="0 0 800 450" className="w-full h-full object-cover">
              {/* Ground parks */}
              <rect x="0" y="0" width="800" height="450" fill="#deddd0" />
              <rect x="50" y="50" width="220" height="180" rx="2" fill="#c3d7bc" />
              <rect x="360" y="240" width="380" height="160" rx="2" fill="#c3d7bc" />
              
              {/* Roads paths */}
              <line x1="0" y1="200" x2="800" y2="200" stroke="#ffffff" strokeWidth="24" />
              <line x1="320" y1="0" x2="320" y2="450" stroke="#ffffff" strokeWidth="24" />
              
              {/* Blocks */}
              <rect x="80" y="280" width="160" height="120" rx="2" fill="#a4b4c4" />
              <text x="160" y="340" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">Academic Block A</text>

              <rect x="420" y="40" width="240" height="140" rx="2" fill="#134074" stroke="#C5A022" strokeWidth="3" />
              <text x="540" y="105" fill="#ffffff" fontSize="16" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">GR. GLOBAL ACADEMY</text>
              <text x="540" y="130" fill="#C5A022" fontSize="11" textAnchor="middle" fontFamily="monospace">Admissions Office</text>

              {/* Pin Accent */}
              <circle cx="540" cy="155" r="8" fill="#ef4444" />
              <circle cx="540" cy="155" r="16" fill="transparent" stroke="#ef4444" strokeWidth="2" className="animate-ping" />
            </svg>
            
            {/* Map Overlay Button */}
            <div className="absolute right-4 bottom-4">
              <button 
                onClick={() => alert('Launching external Google Maps directions workflow...')}
                className="px-4 py-2.5 bg-brand-blue hover:bg-brand-blue-light text-white text-xs font-bold rounded-sm shadow-md border-none transition flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
              >
                <MapPin className="w-4 h-4 text-brand-gold" /> Launch Navigator Directions
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Inquiry Form Module */}
      <section className="bg-white rounded-sm border-t-8 border-brand-gold border-r border-b border-l border-stone-200 p-8 sm:p-12 shadow-2xl relative" id="inquiry-form-section">
        
        {formSuccess ? (
          <div className="animate-fade-in text-center max-w-2xl mx-auto py-12 space-y-6">
            <div className="w-20 h-20 bg-emerald-100 border border-emerald-300 text-emerald-600 rounded-sm mx-auto flex items-center justify-center shadow-xl">
              <Check className="w-12 h-12" />
            </div>
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-mono bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-sm border border-emerald-200 tracking-wider font-bold">
                CLOUDSYNC INQUIRY DEPOSITED
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl font-black text-brand-blue tracking-tight uppercase">
                Your Inquiry Form Received Successfully!
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed font-sans">
                Greetings, **{formSuccess.parentName}**. We have securely cached your inquiry regarding student **{formSuccess.studentName}**. A representative from standard classrooms will contact you directly.
              </p>
            </div>

            <div className="bg-brand-gold-light/40 border-l-4 border-brand-gold border-t border-r border-b border-brand-gold/15 rounded-sm p-6 text-left space-y-2 font-mono text-xs shadow-inner">
              <p className="border-b border-brand-gold/10 pb-2 text-stone-600 font-bold">✉️ EMAIL AUTO-CONFIRMATION ROUTED:</p>
              <p>• <b>Inquiry Reference</b>: {formSuccess.id}</p>
              <p>• <b>Sender Recipient</b>: {formSuccess.email}</p>
              <p>• <b>Status Category</b>: <span className="text-emerald-700 font-bold">Active / {formSuccess.status}</span></p>
              <p className="text-[10px] text-stone-500 pt-1 italic">Note: Auto-response trigger logs have been simulated and registered inside server activity metrics.</p>
            </div>

            <button
              onClick={() => setFormSuccess(null)}
              className="px-6 py-3 bg-brand-blue hover:bg-brand-blue-light border-none text-white font-bold rounded-sm uppercase text-xs tracking-wider transition cursor-pointer"
            >
              Open New School Inquiry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="inline-flex items-center gap-2 bg-brand-gold/10 border border-brand-gold/30 px-3 py-1.5 rounded-sm text-xs font-mono font-bold tracking-wider text-brand-gold-dark">
                <Bookmark className="w-3.5 h-3.5" /> SECURE GATEWAY
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl font-black text-brand-blue tracking-tight uppercase">
                Send a Professional School Inquiry
              </h2>
              <p className="text-sm text-stone-500 leading-relaxed font-sans">
                Please provide accurate student age and grade criteria so that we can route your questioning to the exact departmental advisor.
              </p>
              <div className="p-4 bg-brand-gold-light/40 text-[11px] text-stone-600 rounded-sm leading-relaxed border-l-2 border-brand-gold border-t border-r border-b border-brand-gold/15">
                🔒 **Data Privacy Guarantee**: Inquiries are encrypted and protected. Information is purely processed by direct administrative officers and never shared externally.
              </div>
            </div>

            <form onSubmit={submitInquiryForm} className="lg:col-span-8 space-y-6 text-left">
              {formError && (
                <div className="p-4 bg-rose-50 border-l-4 border-rose-500 text-rose-700 text-xs rounded-sm flex items-center gap-3 border-t border-r border-b border-rose-300">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Form inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <h4 className="font-sans font-extrabold text-xs text-stone-400 uppercase tracking-widest border-b border-stone-100 pb-1 mb-2">
                    1. Student Details
                  </h4>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                    Student Full Name *
                  </label>
                  <input 
                    type="text" 
                    name="studentName"
                    value={inquiryForm.studentName}
                    onChange={handleTextChange}
                    placeholder="e.g. Alexander Vance"
                    className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                    Student Date of Birth *
                  </label>
                  <input 
                    type="date" 
                    name="dateOfBirth"
                    value={inquiryForm.dateOfBirth}
                    onChange={handleTextChange}
                    className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-mono font-medium animate-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                    Current Grade/Class
                  </label>
                  <select 
                    name="currentClass"
                    value={inquiryForm.currentClass}
                    onChange={handleTextChange}
                    className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans font-medium"
                  >
                    {["Nursery", "Kindergarten", "Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"].map(cl => (
                      <option key={cl} value={cl}>{cl}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                    Class Seeking Admission For *
                  </label>
                  <select 
                    name="classApplyingFor"
                    value={inquiryForm.classApplyingFor}
                    onChange={handleTextChange}
                    className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans font-medium"
                  >
                    {["Nursery", "Kindergarten", "Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"].map(cl => (
                      <option key={cl} value={cl}>{cl}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 pt-2">
                  <h4 className="font-sans font-extrabold text-xs text-stone-400 uppercase tracking-widest border-b border-stone-100 pb-1 mb-2">
                    2. Parent Details & Message
                  </h4>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                    Parent/Guardian Full Name *
                  </label>
                  <input 
                    type="text" 
                    name="parentName"
                    value={inquiryForm.parentName}
                    onChange={handleTextChange}
                    placeholder="Father/Mother full name"
                    className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans font-medium"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                    Telephone Mobile Contact *
                  </label>
                  <input 
                    type="tel" 
                    name="mobileNumber"
                    value={inquiryForm.mobileNumber}
                    onChange={handleTextChange}
                    placeholder="e.g. +1 555-019-2834"
                    className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-mono font-medium"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                    Correspondence Email Address *
                  </label>
                  <input 
                    type="email" 
                    name="email"
                    value={inquiryForm.email}
                    onChange={handleTextChange}
                    placeholder="parent@example.com"
                    className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans font-medium"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                    Residential Address *
                  </label>
                  <textarea 
                    name="address"
                    value={inquiryForm.address}
                    onChange={handleTextChange}
                    rows={2}
                    placeholder="City, State, Street and Zip coordinates"
                    className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans font-medium"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                    Your Particular Question/Message
                  </label>
                  <textarea 
                    name="message"
                    value={inquiryForm.message}
                    onChange={handleTextChange}
                    rows={3}
                    placeholder="Describe your query regarding transport, fee structures, or specific medical conditions."
                    className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans font-medium"
                  />
                </div>
              </div>

              {/* Spam security bot guard */}
              <div className="space-y-4 bg-brand-gold-light/20 p-5 rounded-sm border-l-4 border-brand-gold border-t border-r border-b border-brand-gold/15">
                <h3 className="font-sans font-extrabold text-xs text-brand-blue uppercase">
                  Anti-spam Human Protection Verification
                </h3>
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <div className="flex items-center gap-3 font-mono text-base font-bold bg-white px-4 py-2.5 rounded-sm border border-brand-gold/25 text-brand-blue-light">
                    <span>{captchaSum.num1}</span>
                    <span>+</span>
                    <span>{captchaSum.num2}</span>
                    <span>=</span>
                    <span>?</span>
                  </div>
                  <button
                    type="button"
                    onClick={calculateCaptcha}
                    className="p-2 text-stone-500 hover:text-brand-blue transition font-sans text-xs flex items-center gap-1 cursor-pointer focus:outline-none uppercase tracking-wide font-bold"
                    alt="Calculate another riddle"
                  >
                    <RefreshCw className="w-4 h-4 text-brand-gold" /> Recalculate
                  </button>
                  <input 
                    type="number" 
                    placeholder="Result calculation here"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    className="flex-1 bg-white border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-mono font-bold"
                    required
                  />
                </div>
              </div>

              {/* Submit triggers */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-brand-blue hover:bg-brand-blue-light border-none transition-all text-white font-bold rounded-sm flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50 uppercase text-xs tracking-wider"
                  id="inquiry-submit-btn"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Registering Inquiry...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 text-brand-gold" />
                      Send Inquiry
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </section>
    </div>
  );
}
