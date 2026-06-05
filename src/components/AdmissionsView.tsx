/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { dbService } from '../lib/firebase';
import { Admission } from '../types';
import { Calendar, Users, ClipboardCheck, DollarSign, CloudCheck, CheckCircle, ShieldAlert, Sparkles, Send, RefreshCw, AlertCircle } from 'lucide-react';

export default function AdmissionsView() {
  const [formData, setFormData] = useState({
    studentName: '',
    dateOfBirth: '',
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    classApplyingFor: 'Class I',
    previousSchool: '',
    parentName: '',
    mobileNumber: '',
    email: '',
    address: '',
    birthCertificate: false,
    transferCertificate: false,
    reportCard: false,
    passportPhoto: false
  });

  const [captchaQuestion, setCaptchaQuestion] = useState({ num1: 0, num2: 0, answer: 0 });
  const [userCaptcha, setUserCaptcha] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<Admission | null>(null);

  // Generate a random math problem for CAPTCHA security
  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 8) + 2;
    const num2 = Math.floor(Math.random() * 9) + 1;
    setCaptchaQuestion({ num1, num2, answer: num1 + num2 });
    setUserCaptcha('');
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    // 1. Validate CAPTCHA
    const parsedUserAnswer = parseInt(userCaptcha.trim());
    if (parsedUserAnswer !== captchaQuestion.answer) {
      setValidationError('Verification code calculation is incorrect. Please compute again.');
      return;
    }

    // 2. Map loaded variables
    const selectedDocs: string[] = [];
    if (formData.birthCertificate) selectedDocs.push('Birth Certificate');
    if (formData.transferCertificate) selectedDocs.push('Transfer Certificate');
    if (formData.reportCard) selectedDocs.push('Academic Report Card');
    if (formData.passportPhoto) selectedDocs.push('Passport Photo');

    setIsSubmitting(true);

    try {
      const admissionData = {
        studentName: formData.studentName,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        classApplyingFor: formData.classApplyingFor,
        previousSchool: formData.previousSchool || 'None / Not Applicable',
        parentName: formData.parentName,
        mobileNumber: formData.mobileNumber,
        email: formData.email,
        address: formData.address,
        requiredDocuments: selectedDocs,
      };

      const result = await dbService.submitAdmission(admissionData);
      setSubmitSuccess(result);
      
      // Reset state
      setFormData({
        studentName: '',
        dateOfBirth: '',
        gender: 'Male',
        classApplyingFor: 'Class I',
        previousSchool: '',
        parentName: '',
        mobileNumber: '',
        email: '',
        address: '',
        birthCertificate: false,
        transferCertificate: false,
        reportCard: false,
        passportPhoto: false
      });
      setUserCaptcha('');
    } catch (err: any) {
      setValidationError('Trouble interacting with the database: ' + (err.message || String(err)));
    } finally {
      setIsSubmitting(false);
    }
  };

  const feesList = [
    { class: "Nursery – Kindergarten", admFee: "$150", tuitionFee: "$280 / term", labFee: "None" },
    { class: "Grade I – Grade V", admFee: "$200", tuitionFee: "$350 / term", labFee: "$40" },
    { class: "Grade VI – Grade X", admFee: "$200", tuitionFee: "$450 / term", labFee: "$80" },
    { class: "Grade XI – XII (Science/Commerce)", admFee: "$250", tuitionFee: "$580 / term", labFee: "$120" }
  ];

  return (
    <div className="space-y-24 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left" id="admissions-root-view">
      {/* 1. Introductory Title section */}
      <section className="bg-brand-blue text-white rounded-sm p-10 sm:p-14 relative overflow-hidden border-l-4 border-brand-gold shadow-xl">
        <div className="absolute top-0 right-0 opacity-10 bg-[radial-gradient(#C5A022_1px,transparent_1px)] [background-size:16px_16px] w-full h-full pointer-events-none"></div>
        <div className="max-w-3xl space-y-4 relative z-10">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-gold">
            ONLINE APPLICANTS
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight uppercase">
            Apply to GR. Global Academy: Register Online
          </h1>
          <p className="text-stone-300 font-sans leading-relaxed text-sm sm:text-base">
            Admission to the forthcoming academic session (2026-27) is fully online. Fill out the application form below, review the age limits, secure fee lists, and upload/confirm your essential files to begin.
          </p>
        </div>
      </section>

      {/* 2. Step by Step Admission Process */}
      <section className="space-y-12">
        <div className="max-w-2xl text-left space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-brand-gold-dark block">THE TIMELINE</span>
          <h2 className="font-sans text-3xl font-extrabold text-brand-blue tracking-tight uppercase">Structured Admission Procedures</h2>
          <p className="text-stone-500 text-sm font-sans">Our transparent four-step pathway to securing a position across any classroom division.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: "01", title: "Registration / Inquiry", desc: "Submit the online query form or the direct Application Form below with essential identification details." },
            { step: "02", title: "Credential Verification", desc: "Our administrative desk checks birth certificates, reports, and parent contact information details." },
            { step: "03", title: "Diagnostic Interaction", desc: "Invite the student and parent for a warm, comfortable interaction, checking aptitude and sports focus." },
            { step: "04", title: "Offer letter issued", desc: "Upon approval, the officer issues a formal letter. Parents wire fees inside five days to finalize seats." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-sm border-t-4 border-brand-gold shadow-sm relative group hover:border hover:border-brand-gold transition duration-300">
              <span className="font-sans font-black text-4xl text-brand-gold/30 group-hover:text-brand-gold/60 transition block mb-4">
                {item.step}
              </span>
              <h3 className="font-sans font-bold text-brand-blue text-base uppercase tracking-tight">
                {item.title}
              </h3>
              <p className="text-xs text-stone-500 font-sans mt-2 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Eligibility & Fees Table */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs uppercase tracking-widest font-extrabold text-brand-gold-dark border-l-4 border-brand-gold pl-3 block">
            TREASURY DETAILS
          </span>
          <h2 className="font-sans text-3xl font-extrabold text-brand-blue tracking-tight uppercase">
            Age Thresholds & Fee Structure
          </h2>
          <p className="text-stone-600 font-sans text-sm sm:text-base leading-relaxed">
            Fees are divided into one-time admissions fees and recurring tuition fees per academic term. Please carefully review student age limits before formulating queries.
          </p>
          <div className="bg-white p-5 rounded-sm border-l-4 border-brand-gold shadow-sm space-y-4 border border-stone-100">
            <h4 className="font-sans font-bold text-sm text-brand-blue flex items-center gap-2 uppercase tracking-wide">
              <Users className="w-5 h-5 text-brand-gold shrink-0" /> Minimum Age Thresholds
            </h4>
            <div className="space-y-2 text-xs font-sans text-stone-500">
              <p>• <b>Nursery</b>: 3 Years completed as of April 1 of the admission year.</p>
              <p>• <b>Class I (Grade One)</b>: 6 Years completed by April 1.</p>
              <p>• <b>Class IX (Grade Nine)</b>: 14 Years completed by April 1.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-sm border-t-8 border-brand-blue border-r border-b border-l border-stone-200 shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse font-sans">
              <thead>
                <tr className="bg-brand-blue text-stone-100 font-sans text-[11px] uppercase tracking-wider font-bold">
                  <th className="py-4 px-6 border-b border-white/10">Class Division</th>
                  <th className="py-4 px-6 border-b border-white/10">Admission Fee</th>
                  <th className="py-4 px-6 border-b border-white/10">Tuition (Term)</th>
                  <th className="py-4 px-6 border-b border-white/10">Science/Lab Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-600 select-none">
                {feesList.map((fee, idx) => (
                  <tr key={idx} className="hover:bg-brand-gold-light/10 transition">
                    <td className="py-4 px-6 font-bold text-brand-blue uppercase tracking-tight text-xs">{fee.class}</td>
                    <td className="py-4 px-6 font-mono font-medium">{fee.admFee}</td>
                    <td className="py-4 px-6 font-mono font-medium">{fee.tuitionFee}</td>
                    <td className="py-4 px-6 font-mono text-xs">{fee.labFee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-stone-50 border-t border-stone-100 text-[10px] text-stone-400 text-center font-mono">
            * Complete details, laboratory caution files & annual sports bus transport are detailed in prospect catalogues.
          </div>
        </div>
      </section>

      {/* 4. Active Admission Form Registration */}
      <section className="bg-white rounded-sm border-t-8 border-brand-gold border-r border-b border-l border-stone-200 p-8 sm:p-12 shadow-2xl relative" id="admission-form-section">
        {submitSuccess ? (
          <div className="animate-fade-in text-center max-w-2xl mx-auto py-12 space-y-6">
            <div className="w-20 h-20 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-sm mx-auto flex items-center justify-center shadow-xl">
              <CheckCircle className="w-12 h-12" />
            </div>
            <div className="space-y-3">
              <span className="text-xs uppercase font-mono bg-emerald-100 text-emerald-700 px-3.5 py-1.5 rounded-sm border border-emerald-200 tracking-wider font-bold">
                APPLICATION SECURED IN DATABASE
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl font-black text-brand-blue tracking-tight uppercase">
                Marksheet and Admissions Submitted!
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed font-sans">
                Congratulations, Parent. We have captured the application details for **{submitSuccess.studentName}** securely. An admissions officer will contact you within 2-3 working days.
              </p>
            </div>

            <div className="bg-brand-gold-light/40 border-l-4 border-brand-gold rounded-sm p-6 text-left space-y-3 font-mono text-xs shadow-inner">
              <p className="border-b border-brand-gold/15 pb-2 text-stone-700 font-bold uppercase tracking-wider">📝 REGISTER RECEIPT DETAILS:</p>
              <p>• <b>Application ID</b>: {submitSuccess.id}</p>
              <p>• <b>Student Registered</b>: {submitSuccess.studentName} ({submitSuccess.classApplyingFor})</p>
              <p>• <b>Submission Stamp</b>: {new Date(submitSuccess.createdAt).toLocaleString()}</p>
              <p>• <b>Active Processing Status</b>: <span className="text-amber-600 font-bold">{submitSuccess.status}</span></p>
            </div>

            <button
              onClick={() => setSubmitSuccess(null)}
              className="px-6 py-4 bg-brand-blue hover:bg-brand-blue-light text-white font-bold rounded-sm transition uppercase text-xs tracking-wider cursor-pointer border-none"
            >
              Submit Another Application
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="inline-flex items-center gap-2 bg-brand-gold/10 border border-brand-gold/30 px-3.5 py-1.5 rounded-sm text-xs font-mono font-bold tracking-wider text-brand-gold-dark">
                <Sparkles className="w-3.5 h-3.5" /> SECURE WEB API
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl font-black text-brand-blue tracking-tight uppercase">
                Online Admission Registration Form
              </h2>
              <p className="text-sm text-stone-500 leading-relaxed font-sans">
                Please complete all fields carefully. The administrator will utilize the provided email and mobile contact numbers to schedule examinations and meetings.
              </p>
              <div className="p-4 bg-stone-50 text-stone-500 rounded-sm space-y-3 text-xs leading-relaxed border-l-4 border-brand-gold border-t border-r border-b border-stone-200">
                <h4 className="font-bold text-stone-700 uppercase tracking-wide font-sans">Required Documents Warning:</h4>
                <p>Ensure documents are validated. Bring original hardcopies of birth registration & previous certificates to the interaction meeting.</p>
              </div>
            </div>

            <form onSubmit={handleFormSubmit} className="lg:col-span-8 space-y-8 text-left">
              {validationError && (
                <div className="p-4 bg-rose-50 border-l-4 border-rose-500 text-rose-700 text-xs rounded-sm flex items-center gap-3 border-t border-r border-b border-rose-300">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* Student details */}
              <div className="space-y-4">
                <h3 className="font-sans font-extrabold text-base text-brand-blue border-b border-stone-100 pb-2 uppercase tracking-tight">
                  1. Student Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                      Full Student Name *
                    </label>
                    <input 
                      type="text" 
                      name="studentName"
                      value={formData.studentName}
                      onChange={handleInputChange}
                      placeholder="e.g. Alexander Vance"
                      className="w-full bg-stone-50 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                      Date of Birth *
                    </label>
                    <input 
                      type="date" 
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      className="w-full bg-stone-50 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-mono"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                      Gender Category
                    </label>
                    <select 
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="w-full bg-stone-50 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                      Class Seeking Admission For *
                    </label>
                    <select 
                      name="classApplyingFor"
                      value={formData.classApplyingFor}
                      onChange={handleInputChange}
                      className="w-full bg-stone-50 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans"
                      required
                    >
                      {["Nursery", "Kindergarten", "Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII", "Class IX", "Class X", "Class XI", "Class XII"].map(cl => (
                        <option key={cl} value={cl}>{cl}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                      Previous School Attended (If Any)
                    </label>
                    <input 
                      type="text" 
                      name="previousSchool"
                      value={formData.previousSchool}
                      onChange={handleInputChange}
                      placeholder="Leave blank if first admission"
                      className="w-full bg-stone-50 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Parent details */}
              <div className="space-y-4">
                <h3 className="font-sans font-extrabold text-base text-brand-blue border-b border-stone-100 pb-2 uppercase tracking-tight">
                  2. Parent / Guardian Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-1">
                    <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                      Parent/Guardian Name *
                    </label>
                    <input 
                      type="text" 
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleInputChange}
                      placeholder="Father/Mother full name"
                      className="w-full bg-stone-50 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                      Mobile Number *
                    </label>
                    <input 
                      type="tel" 
                      name="mobileNumber"
                      value={formData.mobileNumber}
                      onChange={handleInputChange}
                      placeholder="e.g. +1 555-019-2834"
                      className="w-full bg-stone-50 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-mono"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="parent@example.com"
                      className="w-full bg-stone-50 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans"
                      required
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-bold text-stone-500 uppercase font-sans tracking-wider mb-2">
                      Permanent Address *
                    </label>
                    <textarea 
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={2}
                      placeholder="State, City, Street & Zip Block"
                      className="w-full bg-stone-50 border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Requirement Declarations checklist */}
              <div className="space-y-4">
                <h3 className="font-sans font-extrabold text-base text-brand-blue border-b border-stone-100 pb-2 uppercase tracking-tight">
                  3. Essential Documents Checklist (Confirm Softcopies Ready)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 bg-stone-50 p-4 rounded-sm border-l-4 border-brand-gold border-t border-r border-b border-stone-200 select-none cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="birthCertificate"
                      checked={formData.birthCertificate}
                      onChange={handleInputChange}
                      className="w-4.5 h-4.5 text-brand-blue focus:ring-0"
                    />
                    <div>
                      <span className="block text-sm font-bold text-brand-blue uppercase tracking-tight text-xs">Birth Certificate *</span>
                      <span className="text-[10px] text-stone-400 block font-sans">Official municipal register cert</span>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 bg-stone-50 p-4 rounded-sm border-l-4 border-brand-gold border-t border-r border-b border-stone-200 select-none cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="transferCertificate"
                      checked={formData.transferCertificate}
                      onChange={handleInputChange}
                      className="w-4.5 h-4.5 text-brand-blue focus:ring-0"
                    />
                    <div>
                      <span className="block text-sm font-bold text-brand-blue uppercase tracking-tight text-xs">Transfer Certificate</span>
                      <span className="text-[10px] text-stone-400 block font-sans">Required only for Grade II & above</span>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 bg-stone-50 p-4 rounded-sm border-l-4 border-brand-gold border-t border-r border-b border-stone-200 select-none cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="reportCard"
                      checked={formData.reportCard}
                      onChange={handleInputChange}
                      className="w-4.5 h-4.5 text-brand-blue focus:ring-0"
                    />
                    <div>
                      <span className="block text-sm font-bold text-brand-blue uppercase tracking-tight text-xs">Academic Marksheet</span>
                      <span className="text-[10px] text-stone-400 block font-sans">Scores file from previous academy</span>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 bg-stone-50 p-4 rounded-sm border-l-4 border-brand-gold border-t border-r border-b border-stone-200 select-none cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="passportPhoto"
                      checked={formData.passportPhoto}
                      onChange={handleInputChange}
                      className="w-4.5 h-4.5 text-brand-blue focus:ring-0"
                    />
                    <div>
                      <span className="block text-sm font-bold text-brand-blue uppercase tracking-tight text-xs">Student Passport Photo *</span>
                      <span className="text-[10px] text-stone-400 block font-sans">Recent identity photo</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Bot / CAPTCHA Guard */}
              <div className="space-y-4 bg-brand-gold-light/20 p-5 rounded-sm border-l-4 border-brand-gold border-t border-r border-b border-brand-gold/15">
                <h3 className="font-sans font-extrabold text-sm text-brand-blue uppercase tracking-tight">
                  4. Automated Anti-Bot CAPTCHA Security
                </h3>
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <div className="flex items-center gap-3 font-mono text-base font-bold bg-white px-4 py-2.5 rounded-sm border border-brand-gold/25 text-brand-blue-light">
                    <span>{captchaQuestion.num1}</span>
                    <span>+</span>
                    <span>{captchaQuestion.num2}</span>
                    <span>=</span>
                    <span>?</span>
                  </div>
                  <button
                    type="button"
                    onClick={generateCaptcha}
                    className="p-2 text-stone-500 hover:text-brand-blue transition font-bold uppercase tracking-wide text-[10px] flex items-center gap-1 cursor-pointer focus:outline-none"
                    title="Generate new calculation"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-brand-gold" /> Recalculate
                  </button>
                  <input 
                    type="number" 
                    placeholder="Compute sum here"
                    value={userCaptcha}
                    onChange={(e) => setUserCaptcha(e.target.value)}
                    className="flex-1 bg-white border border-stone-300 rounded-sm px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue font-mono font-bold"
                    required
                  />
                </div>
              </div>

              {/* Submit trigger */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-brand-blue hover:bg-brand-blue-light border-none text-white font-bold rounded-sm flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50 uppercase text-xs tracking-widest"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      Uploading & Registering Application...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 text-brand-gold" />
                      Submit Admissions Application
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
