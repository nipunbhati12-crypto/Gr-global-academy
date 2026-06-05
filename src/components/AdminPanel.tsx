/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { dbService, authService, logActivity } from '../lib/firebase';
import { Inquiry, Admission, CMSContent, NewsEvent, GalleryItem, AdminUser, ActivityLog } from '../types';
import { LayoutDashboard, Users, ClipboardList, PencilRuler, BarChart3, LockKeyhole, FolderLock, Sparkles, Check, X, Search, FileDown, Trash2, MailCheck, Eye, LogOut, CheckCircle2, ShieldCheck, Database, CalendarCheck, AlertCircle, RefreshCw } from 'lucide-react';

interface AdminPanelProps {
  cmsData: CMSContent;
  onCMSUpdate: (data: CMSContent) => void;
  inquiries: Inquiry[];
  onInquiriesUpdate: () => void;
  admissions: Admission[];
  onAdmissionsUpdate: () => void;
  newsEvents: NewsEvent[];
  onNewsEventsUpdate: () => void;
  galleryItems: GalleryItem[];
  onGalleryItemsUpdate: () => void;
  adminUser: AdminUser | null;
  onSignIn: (user: AdminUser) => void;
  onSignOut: () => void;
}

export default function AdminPanel({
  cmsData, onCMSUpdate, inquiries, onInquiriesUpdate,
  admissions, onAdmissionsUpdate, newsEvents, onNewsEventsUpdate,
  galleryItems, onGalleryItemsUpdate, adminUser, onSignIn, onSignOut
}: AdminPanelProps) {
  
  // Tab states: 'dashboard' | 'inquiries' | 'admissions' | 'cms' | 'reports'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inquiries' | 'admissions' | 'cms' | 'reports'>('dashboard');
  
  // Authentication login states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginName, setLoginName] = useState('Administrator');
  const [loginRole, setLoginRole] = useState<'SuperAdmin' | 'AdmissionOfficer' | 'Staff'>('SuperAdmin');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Search & Filter state
  const [inquirySearch, setInquirySearch] = useState('');
  const [inquiryFilterStatus, setInquiryFilterStatus] = useState<'All' | 'New' | 'Contacted' | 'Closed'>('All');
  const [admissionSearch, setAdmissionSearch] = useState('');
  const [admissionFilterStatus, setAdmissionFilterStatus] = useState<'All' | 'Pending' | 'Approved' | 'Rejected'>('All');

  // Logs stream state
  const [systemLogs, setSystemLogs] = useState<ActivityLog[]>([]);

  // Email replying state
  const [replyTargetInquiry, setReplyTargetInquiry] = useState<Inquiry | null>(null);
  const [replySubject, setReplySubject] = useState('');
  const [replyMessage, setReplyMessage] = useState('');
  const [replySuccessMessage, setReplySuccessMessage] = useState('');

  // CMS Content Local Edits
  const [localCMS, setLocalCMS] = useState<CMSContent>({ ...cmsData });
  const [cmsSaveStatus, setCmsSaveStatus] = useState('');

  // Add Announcement states
  const [newNewsTitle, setNewNewsTitle] = useState('');
  const [newNewsType, setNewNewsType] = useState<'News' | 'Event'>('News');
  const [newNewsDate, setNewNewsDate] = useState('');
  const [newNewsContent, setNewNewsContent] = useState('');
  const [newNewsImg, setNewNewsImg] = useState('https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=400');

  // Add Photo states
  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoCat, setNewPhotoCat] = useState<'Events' | 'Campus' | 'Sports' | 'Cultural'>('Campus');
  const [newPhotoImg, setNewPhotoImg] = useState('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800');

  // Load activity logs and reset structures on auth status changes
  useEffect(() => {
    setLocalCMS({ ...cmsData });
    const loadLogs = async () => {
      const logs = await dbService.getActivityLogs();
      setSystemLogs(logs);
    };
    loadLogs();
  }, [adminUser, cmsData]);

  const refreshLogsList = async () => {
    const logs = await dbService.getActivityLogs();
    setSystemLogs(logs);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (loginPassword.trim() !== 'admin2026') {
      setLoginError('Incorrect password. (Review instruction credentials: use password "admin2026")');
      return;
    }

    const matchedUser = await authService.signInMock(
      loginEmail || 'admin@grglobal.edu', 
      loginName || 'Principal Susan', 
      loginRole
    );
    onSignIn(matchedUser);
    setLoginPassword('');
    refreshLogsList();
  };

  // ---------------- OPERATIONS WORKFLOWS ----------------

  const handleInquiryStatusChange = async (id: string, status: 'New' | 'Contacted' | 'Closed') => {
    if (!adminUser) return;
    await dbService.updateInquiryStatus(id, status, '', adminUser.email);
    onInquiriesUpdate();
    refreshLogsList();
  };

  const handleAdmissionStatusChange = async (id: string, status: 'Pending' | 'Approved' | 'Rejected', notes?: string) => {
    if (!adminUser) return;
    await dbService.updateAdmissionStatus(id, status, notes || '', adminUser.email);
    onAdmissionsUpdate();
    refreshLogsList();
  };

  const handleInquiryDelete = async (id: string) => {
    if (!adminUser) return;
    if (confirm('Verify: Do you want to delete this Inquiry record? This cannot be undone.')) {
      await dbService.deleteInquiry(id, adminUser.email);
      onInquiriesUpdate();
      refreshLogsList();
    }
  };

  const handleCMSSave = async () => {
    if (!adminUser) return;
    setCmsSaveStatus('Synchronizing text layers with Database...');
    try {
      await dbService.updateCMSContent(localCMS, adminUser.email);
      onCMSUpdate(localCMS);
      setCmsSaveStatus('CMS Changes Saved Successfully and propagated live!');
      setTimeout(() => setCmsSaveStatus(''), 4000);
      refreshLogsList();
    } catch (e: any) {
      setCmsSaveStatus('Upload error: ' + e.message);
    }
  };

  // Adding dynamic News or Photo CMS item
  const handleAddNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminUser) return;
    await dbService.addNewsEvent({
      title: newNewsTitle,
      type: newNewsType,
      date: newNewsDate || 'June 2026',
      content: newNewsContent,
      imageUrl: newNewsImg
    }, adminUser.email);
    
    // Reset inputs
    setNewNewsTitle('');
    setNewNewsContent('');
    setNewNewsDate('');
    
    onNewsEventsUpdate();
    refreshLogsList();
    alert('Announcement published successfully.');
  };

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminUser) return;
    await dbService.addGalleryItem({
      title: newPhotoTitle,
      category: newPhotoCat,
      imageUrl: newPhotoImg
    }, adminUser.email);

    setNewPhotoTitle('');
    onGalleryItemsUpdate();
    refreshLogsList();
    alert('Gallery photo added successfully.');
  };

  const handleNewsDelete = async (id: string) => {
    if (!adminUser) return;
    if (confirm('Delete this announcement?')) {
      await dbService.deleteNewsEvent(id, adminUser.email);
      onNewsEventsUpdate();
      refreshLogsList();
    }
  };

  const handlePhotoDelete = async (id: string) => {
    if (!adminUser) return;
    if (confirm('Delete this gallery item?')) {
      await dbService.deleteGalleryItem(id, adminUser.email);
      onGalleryItemsUpdate();
      refreshLogsList();
    }
  };

  // Reply email trigger
  const triggerReplyEmailModal = (inq: Inquiry) => {
    setReplyTargetInquiry(inq);
    setReplySubject(`Re: Inquiry regarding ${inq.studentName} for class ${inq.classApplyingFor}`);
    setReplyMessage(`Dear ${inq.parentName},\n\nThank you for reaching out to GR. Global Academy.\n\nRegarding your inquiry: "${inq.message}", we would like to inform you that our subject and sports advisors are reviewing the application status. We invite you to coordinate an interactive visit next Tuesday.\n\nWarm regards,\nGR. Global Admissions Desk`);
    setReplySuccessMessage('');
  };

  const executeSimulatedReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyTargetInquiry || !adminUser) return;

    logActivity(adminUser.email, 'EMAIL_REPLY', `Sent email reply to parent: "${replyTargetInquiry.parentName}" at <${replyTargetInquiry.email}>`);
    dbService.updateInquiryStatus(replyTargetInquiry.id, 'Contacted', 'Replied via Email', adminUser.email);
    
    setReplySuccessMessage('Email Dispatch Simulated Successfully. Parent status updated to "Contacted"');
    onInquiriesUpdate();
    refreshLogsList();
    setTimeout(() => {
      setReplyTargetInquiry(null);
    }, 2000);
  };

  // Export Inquiry database as CSV file downloads
  const handleExportCSV = () => {
    const headers = ['InquiryID', 'StudentName', 'ClassApplyingFor', 'ParentName', 'Mobile', 'Email', 'Status', 'DateCreated'];
    const rows = inquiries.map(item => [
      item.id,
      `"${item.studentName.replace(/"/g, '""')}"`,
      item.classApplyingFor,
      `"${item.parentName.replace(/"/g, '""')}"`,
      item.mobileNumber,
      item.email,
      item.status,
      item.createdAt
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `GR_Academy_Inquiries_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    logActivity(adminUser?.email || 'admin@grglobal.edu', 'EXPORTER_CSV', 'Downloaded complete parent prospective inquiries as Sheet table');
    refreshLogsList();
  };

  // Filter computations
  const filteredInquiriesList = inquiries.filter(item => {
    const query = inquirySearch.toLowerCase();
    const matchesKeyword = item.studentName.toLowerCase().includes(query) || 
                           item.parentName.toLowerCase().includes(query) ||
                           item.mobileNumber.includes(query) ||
                           item.email.toLowerCase().includes(query);
    const matchesFilter = inquiryFilterStatus === 'All' || item.status === inquiryFilterStatus;
    return matchesKeyword && matchesFilter;
  });

  const filteredAdmissionsList = admissions.filter(item => {
    const query = admissionSearch.toLowerCase();
    const matchesKeyword = item.studentName.toLowerCase().includes(query) ||
                           item.parentName.toLowerCase().includes(query) ||
                           item.mobileNumber.includes(query) ||
                           item.email.toLowerCase().includes(query);
    const matchesFilter = admissionFilterStatus === 'All' || item.status === admissionFilterStatus;
    return matchesKeyword && matchesFilter;
  });

  // Approved student enrollments metrics
  const totalEnrolledCounter = admissions.filter(item => item.status === 'Approved').length;

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left" id="admin-panel-base">
      {!adminUser ? (
        // ---------------- SECURE LOGIN DIALOG ----------------
        <div className="max-w-md mx-auto my-12 bg-white rounded-sm border-t-8 border-brand-gold border-r border-b border-l border-stone-200 p-8 shadow-2xl relative">
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-brand-gold-light/40 text-brand-blue border border-brand-gold/30 rounded-sm mx-auto flex items-center justify-center shadow">
              <FolderLock className="w-8 h-8" />
            </div>
            <div>
              <h1 className="font-sans text-2xl font-black text-brand-blue uppercase tracking-tight">
                Administrative Officers Portal
              </h1>
              <p className="text-stone-400 text-xs mt-1 font-sans">
                Enter your security credentials to access inquiry lists and static CMS structures.
              </p>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 mt-8 text-left">
            {loginError && (
              <div className="p-3 bg-rose-50 border-l-4 border-rose-500 text-rose-700 text-xs rounded-sm flex items-center gap-2.5 border-t border-r border-b border-rose-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 font-sans">
                Authorized Email Address
              </label>
              <input 
                type="email" 
                placeholder="e.g. susan@grglobal.edu" 
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-xs focus:ring-1 focus:ring-brand-blue focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 font-sans">
                Account Holder Name
              </label>
              <input 
                type="text" 
                placeholder="e.g. Dr. Susan Taylor" 
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-xs focus:ring-1 focus:ring-brand-blue focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1 font-sans">
                  Access Role Level
                </label>
                <select 
                  value={loginRole}
                  onChange={(e) => setLoginRole(e.target.value as any)}
                  className="w-full bg-stone-55 border border-stone-300 rounded-sm px-3 py-3 text-xs focus:ring-1 focus:ring-brand-blue focus:outline-none"
                >
                  <option value="SuperAdmin">SuperAdmin</option>
                  <option value="AdmissionOfficer">AdmissionOfficer</option>
                  <option value="Staff">Staff</option>
                </select>
              </div>
              
              <div>
                <label className="block text-[10px] font-bold text-stone-500 tracking-wider uppercase mb-1 font-sans">
                  Database Password *
                </label>
                <input 
                  type="password" 
                  placeholder="admin2026" 
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-stone-55 border border-stone-300 rounded-sm px-4 py-3 text-xs font-mono font-bold tracking-widest focus:ring-1 focus:ring-brand-blue focus:outline-none"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-brand-blue text-white font-bold rounded-sm text-xs hover:bg-brand-blue-light transition-all flex justify-center items-center gap-1.5 cursor-pointer shadow-md mt-2 uppercase tracking-widest"
            >
              <LockKeyhole className="w-4 h-4 text-brand-gold shrink-0" /> Launch Control Center
            </button>
            
            <div className="p-3.5 rounded-sm bg-brand-gold-light/40 border-l-2 border-brand-gold border-t border-r border-b border-brand-gold/15 text-[10px] text-stone-600 leading-relaxed font-mono text-center">
              💡 <b>Developer Verification Code</b>: Use password <b>admin2026</b> to check all dashboard activities instantly!
            </div>
          </form>
        </div>
      ) : (
        // ---------------- AUTHENTICATED WORKSPACE ----------------
        <div className="space-y-8">
          
          {/* Header Dashboard panel */}
          <div className="bg-gradient-to-r from-brand-blue to-brand-blue-light text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border border-brand-gold/25 relative overflow-hidden shadow-xl">
            <div className="absolute right-0 bottom-0 opacity-5">
              <Database className="w-96 h-96" />
            </div>
            
            <div className="space-y-1 relative z-10">
              <div className="flex items-center gap-3">
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest bg-brand-gold text-stone-900 px-3 py-1 rounded inline-block">
                  AUTHENTICATED OFFICE
                </span>
                <span className="flex items-center gap-1 text-xs text-brand-gold font-mono">
                  <Database className="w-3.5 h-3.5" />
                  {dbService.isCloudMode() ? "Cloud Firestore Mode active" : "Offline Sandbox mode active"}
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight">
                Academic Operations Desk
              </h1>
              <p className="text-stone-300 text-xs">Welcome back, <b>{adminUser.name}</b>. System reports are synchronized.</p>
            </div>

            <div className="flex gap-2 relative z-10">
              <button 
                onClick={onSignOut}
                className="px-4 py-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-xl hover:bg-rose-500/20 text-xs font-bold transition flex items-center gap-1 cursor-pointer"
              >
                <LogOut className="w-4 h-4" /> End Admin Session
              </button>
            </div>
          </div>

          {/* Tab Selection Row */}
          <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-3">
            {[
              { id: 'dashboard', label: 'Summary Stats', icon: <LayoutDashboard className="w-4 h-4" /> },
              { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: <MailCheck className="w-4 h-4" /> },
              { id: 'admissions', label: `Applications (${admissions.length})`, icon: <ClipboardList className="w-4 h-4" /> },
              { id: 'cms', label: 'Website CMS Builder', icon: <PencilRuler className="w-4 h-4" /> },
              { id: 'reports', label: 'System Audit Logs', icon: <BarChart3 className="w-4 h-4" /> }
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition ${
                    isActive
                      ? 'bg-brand-blue text-white shadow'
                      : 'bg-white text-stone-600 hover:bg-stone-50 border border-stone-200'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* TAB 1: SUMMARY STATISTICAL DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                  <span className="text-xs text-stone-400 block font-display uppercase tracking-widest font-bold">Total Inquiries Received</span>
                  <span className="text-3xl font-mono font-bold text-brand-blue block mt-1">{inquiries.length}</span>
                  <span className="text-[10px] text-stone-400 block mt-2">📬 Prospects parent questions</span>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                  <span className="text-xs text-stone-400 block font-display uppercase tracking-widest font-bold">Pending Applications</span>
                  <span className="text-3xl font-mono font-bold text-amber-500 block mt-1">
                    {admissions.filter(item => item.status === 'Pending').length}
                  </span>
                  <span className="text-[10px] text-stone-400 block mt-2">⏳ Requires credential check</span>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                  <span className="text-xs text-stone-400 block font-display uppercase tracking-widest font-bold">Students Approved</span>
                  <span className="text-3xl font-mono font-bold text-emerald-500 block mt-1">{totalEnrolledCounter}</span>
                  <span className="text-[10px] text-stone-400 block mt-2">✅ Ready for fee ledger</span>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
                  <span className="text-xs text-stone-400 block font-display uppercase tracking-widest font-bold">News & Announcements</span>
                  <span className="text-3xl font-mono font-bold text-brand-blue block mt-1">{newsEvents.length}</span>
                  <span className="text-[10px] text-stone-400 block mt-2">📣 Managed blog highlights</span>
                </div>
              </div>

              {/* Graphical performance overview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Visual Chart Card */}
                <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm text-left">
                  <h3 className="font-display font-extrabold text-base text-brand-blue mb-6">
                    Inquiry Distribution Class-Wise
                  </h3>
                  <div className="space-y-4">
                    {["Nursery", "Class I", "Class VI", "Class XI"].map(cl => {
                      const count = inquiries.filter(i => i.classApplyingFor === cl || i.currentClass === cl).length;
                      const percentage = inquiries.length > 0 ? (count / inquiries.length) * 100 : 0;
                      return (
                        <div key={cl} className="space-y-1.5 font-sans">
                          <div className="flex justify-between text-xs font-semibold text-stone-600">
                            <span>{cl} Applicants Category</span>
                            <span className="font-mono">{count} Inquiries ({Math.round(percentage)}%)</span>
                          </div>
                          <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                            <div 
                              className="bg-brand-gold h-full" 
                              style={{ width: `${Math.max(percentage, 3)}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Micro-feed actions logs */}
                <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm text-left flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-extrabold text-white text-xs uppercase bg-brand-blue p-2.5 rounded-xl flex items-center gap-1 mb-4 select-none">
                      <ShieldCheck className="w-4 h-4 text-brand-gold" /> Critical System Actions feed
                    </h3>
                    <div className="space-y-4 max-h-[220px] overflow-y-auto pr-1">
                      {systemLogs.slice(0, 4).map((log) => (
                        <div key={log.id} className="text-xs border-b border-stone-100 pb-2">
                          <div className="flex justify-between items-center text-stone-400 font-mono text-[9px]">
                            <span>{log.userEmail.split('@')[0]}</span>
                            <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                          </div>
                          <p className="font-semibold text-stone-700 mt-1">{log.action}</p>
                          <p className="text-stone-500 font-sans mt-0.5">{log.details}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('reports')} 
                    className="w-full text-center text-[10px] font-bold text-brand-blue-light uppercase tracking-wide hover:text-brand-gold transition cursor-pointer pt-4 border-t border-stone-100 mt-4 block"
                  >
                    View Complete Audit Logs
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: INQUIRIES MANAGEMENT */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6 animate-fade-in text-left">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-2xl border border-stone-200">
                <div className="flex-1 w-full text-xs flex gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
                    <input 
                      type="text" 
                      placeholder="Search Inquiries by Student, Parent or Phone..." 
                      value={inquirySearch}
                      onChange={(e) => setInquirySearch(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl pl-9 pr-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans"
                    />
                  </div>
                  <select
                    value={inquiryFilterStatus}
                    onChange={(e) => setInquiryFilterStatus(e.target.value as any)}
                    className="bg-stone-50 border border-stone-300 rounded-xl px-3 py-3 text-xs focus:outline-none"
                  >
                    <option value="All">All statuses</option>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
                
                <button
                  onClick={handleExportCSV}
                  className="px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <FileDown className="w-4 h-4 text-emerald-150" /> Export Inquiries Excel/CSV
                </button>
              </div>

              {/* Inquiry list details Grid */}
              <div className="space-y-4">
                {filteredInquiriesList.length === 0 ? (
                  <div className="p-8 bg-stone-50 rounded-2xl border border-stone-200 text-center font-sans text-xs text-stone-400">
                    No inquiries recorded matching search terms or statuses filter.
                  </div>
                ) : (
                  filteredInquiriesList.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4 border-l-4 hover:shadow-md transition" style={{ borderLeftColor: item.status === 'New' ? '#ef4444' : item.status === 'Contacted' ? '#d97706' : '#10b981' }}>
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-display font-extrabold text-base text-brand-blue block">Student: {item.studentName}</span>
                            <span className="text-[10px] font-mono bg-stone-100 px-2.5 py-0.5 rounded font-bold text-stone-500 uppercase">Applying: {item.classApplyingFor}</span>
                          </div>
                          <p className="text-xs text-stone-400 font-mono mt-0.5">Reference: {item.id} | Born: {item.dateOfBirth} | Current Grade: {item.currentClass}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={item.status}
                            onChange={(e) => handleInquiryStatusChange(item.id, e.target.value as any)}
                            className="bg-stone-50 border border-stone-300 rounded-lg p-1.5 text-xs font-semibold focus:outline-none cursor-pointer"
                          >
                            <option value="New">Status: New</option>
                            <option value="Contacted">Status: Contacted</option>
                            <option value="Closed">Status: Closed</option>
                          </select>
                          <button
                            onClick={() => triggerReplyEmailModal(item)}
                            className="px-3 py-1.5 bg-brand-blue hover:bg-brand-blue-light text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                          >
                            Reply via Email
                          </button>
                          <button
                            onClick={() => handleInquiryDelete(item.id)}
                            className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition"
                            title="Delete Inquiry Record"
                          >
                            <Trash2 className="w-4 h-4 font-bold" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-stone-50 p-4 rounded-xl border border-stone-100 text-xs text-stone-600">
                        <div>
                          <p>👤 <b>Parent</b>: {item.parentName}</p>
                          <p className="mt-1">📞 <b>Mobile</b>: {item.mobileNumber}</p>
                          <p className="mt-1">✉️ <b>Email Address</b>: <span className="underline font-mono">{item.email}</span></p>
                        </div>
                        <div>
                          <p>📍 <b>Residential Address</b>: {item.address}</p>
                          <p className="mt-1 italic bg-white p-2 rounded border border-stone-200 mt-1.5">
                            <b>Query</b>: "{item.message || 'No additional questions specified.'}"
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: ADMISSIONS APPLICATIONS */}
          {activeTab === 'admissions' && (
            <div className="space-y-6 animate-fade-in text-left">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-2xl border border-stone-200">
                <div className="flex-1 w-full text-xs flex gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
                    <input 
                      type="text" 
                      placeholder="Search Applications by Student or Parent Name..." 
                      value={admissionSearch}
                      onChange={(e) => setAdmissionSearch(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl pl-9 pr-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-blue font-sans"
                    />
                  </div>
                  <select
                    value={admissionFilterStatus}
                    onChange={(e) => setAdmissionFilterStatus(e.target.value as any)}
                    className="bg-stone-50 border border-stone-300 rounded-xl px-3 py-3 text-xs focus:outline-none"
                  >
                    <option value="All">All application status</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>

              {/* Admissions details table cards */}
              <div className="space-y-4">
                {filteredAdmissionsList.length === 0 ? (
                  <div className="p-8 bg-stone-50 rounded-2xl border border-stone-200 text-center font-sans text-xs text-stone-400">
                    No admission applications found matching query details.
                  </div>
                ) : (
                  filteredAdmissionsList.map((item) => (
                    <div key={item.id} className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4">
                      <div className="flex justify-between items-start flex-wrap gap-2 border-b border-stone-100 pb-3">
                        <div>
                          <h3 className="font-display font-extrabold text-base text-brand-blue">
                            Application: {item.studentName} ({item.gender})
                          </h3>
                          <p className="text-xs text-stone-400 font-mono mt-0.5">ID: {item.id} | Born: {item.dateOfBirth} | Seeking Class: <b>{item.classApplyingFor}</b></p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold font-mono px-3 py-1.5 rounded-full uppercase border ${
                            item.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-300' : 
                            item.status === 'Rejected' ? 'bg-rose-50 text-rose-700 border-rose-300' : 'bg-amber-50 text-amber-700 border-amber-300 animate-pulse'
                          }`}>
                            🛡️ {item.status}
                          </span>

                          <button
                            onClick={() => handleAdmissionStatusChange(item.id, 'Approved', 'Credentials and age eligibility validated successfully.')}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleAdmissionStatusChange(item.id, 'Rejected', 'Class quota completed or diagnostic age criteria mismatch.')}
                            className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-lg transition cursor-pointer"
                          >
                            Reject
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-stone-600 leading-relaxed">
                        <div>
                          <p className="font-semibold text-brand-blue-light uppercase tracking-wide text-[10px] mb-1 text-stone-400">Parent Contacts:</p>
                          <p>👤 Name: <b>{item.parentName}</b></p>
                          <p>📞 Phone: {item.mobileNumber}</p>
                          <p>✉️ Email: <span className="underline">{item.email}</span></p>
                        </div>
                        <div>
                          <p className="font-semibold text-brand-blue-light uppercase tracking-wide text-[10px] mb-1 text-stone-400">Academic & Residence:</p>
                          <p>📍 Address: {item.address}</p>
                          <p>📖 Previous Academy: {item.previousSchool}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-brand-blue-light uppercase tracking-wide text-[10px] mb-1 text-stone-400">Attached Softcopies:</p>
                          {item.requiredDocuments.length === 0 ? (
                            <span className="text-stone-400 italic">No declarations ticked.</span>
                          ) : (
                            <ul className="space-y-1">
                              {item.requiredDocuments.map((doc, dIdx) => (
                                <li key={dIdx} className="flex items-center gap-1 text-stone-500 font-sans">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                  <span>{doc}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 4: CMS WEBSITE CONTENT BUILDER */}
          {activeTab === 'cms' && (
            <div className="space-y-8 animate-fade-in text-left">
              {cmsSaveStatus && (
                <div className="p-3.5 bg-blue-50 border border-blue-200 text-blue-800 text-xs rounded-xl flex items-center gap-2.5 font-sans font-bold">
                  <Database className="w-4 h-4 animate-spin text-blue-600 shrink-0" />
                  <span>{cmsSaveStatus}</span>
                </div>
              )}

              {/* Direct Landing Copy Editor */}
              <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 space-y-6">
                <div className="border-b border-stone-100 pb-3">
                  <h3 className="font-display font-black text-lg text-brand-blue">
                    Homepage Landing Page Copywriter
                  </h3>
                  <p className="text-stone-400 text-xs">Enter text details to instantly replace live homepage tags.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 tracking-wider uppercase mb-1">
                      Hero Headline Headline
                    </label>
                    <textarea 
                      value={localCMS.heroHeadline}
                      onChange={(e) => setLocalCMS({ ...localCMS, heroHeadline: e.target.value })}
                      rows={2}
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-xs font-sans focus:ring-1 focus:ring-brand-blue focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 tracking-wider uppercase mb-1">
                      Hero Subheadline tag message
                    </label>
                    <textarea 
                      value={localCMS.heroSubheadline}
                      onChange={(e) => setLocalCMS({ ...localCMS, heroSubheadline: e.target.value })}
                      rows={2}
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-xs font-sans focus:ring-1 focus:ring-brand-blue focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 tracking-wider uppercase mb-1">
                        Our Vision Statement (About section)
                      </label>
                      <textarea 
                        value={localCMS.vision}
                        onChange={(e) => setLocalCMS({ ...localCMS, vision: e.target.value })}
                        rows={3}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-xs font-sans focus:ring-1 focus:ring-brand-blue focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 tracking-wider uppercase mb-1">
                        Our Mission Statement (About section)
                      </label>
                      <textarea 
                        value={localCMS.mission}
                        onChange={(e) => setLocalCMS({ ...localCMS, mission: e.target.value })}
                        rows={3}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-xs font-sans focus:ring-1 focus:ring-brand-blue focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 tracking-wider uppercase mb-1">
                      Main About Us School Description text
                    </label>
                    <textarea 
                      value={localCMS.aboutText}
                      onChange={(e) => setLocalCMS({ ...localCMS, aboutText: e.target.value })}
                      rows={3}
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-xs font-sans focus:ring-1 focus:ring-brand-blue focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-500 tracking-wider uppercase mb-1">
                      Official Principal message correspondence letter
                    </label>
                    <textarea 
                      value={localCMS.principalMessage}
                      onChange={(e) => setLocalCMS({ ...localCMS, principalMessage: e.target.value })}
                      rows={5}
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-xs font-sans focus:ring-1 focus:ring-brand-blue focus:outline-none leading-relaxed"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 tracking-wide uppercase mb-1">
                        School Email Address
                      </label>
                      <input 
                        type="email"
                        value={localCMS.contactEmail}
                        onChange={(e) => setLocalCMS({ ...localCMS, contactEmail: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-brand-blue focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 tracking-wide uppercase mb-1">
                        School Phone Hotline
                      </label>
                      <input 
                        type="text"
                        value={localCMS.contactPhone}
                        onChange={(e) => setLocalCMS({ ...localCMS, contactPhone: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-brand-blue focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-500 tracking-wide uppercase mb-1">
                        School Physical Coordinates
                      </label>
                      <input 
                        type="text"
                        value={localCMS.contactAddress}
                        onChange={(e) => setLocalCMS({ ...localCMS, contactAddress: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-brand-blue focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex justify-end">
                  <button
                    onClick={handleCMSSave}
                    className="px-6 py-3 bg-brand-blue hover:bg-brand-blue-light text-white font-extrabold text-xs rounded-xl shadow transition cursor-pointer flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0" /> Commit Copywriter Changes
                  </button>
                </div>
              </div>

              {/* Announcements Section Manager */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* 1. News Editor */}
                <div className="lg:col-span-6 bg-white rounded-3xl border border-stone-200 p-6 space-y-6">
                  <div className="border-b border-stone-100 pb-2">
                    <h3 className="font-display font-extrabold text-sm text-brand-blue">
                      Publish School Announcement (News & Events)
                    </h3>
                  </div>

                  <form onSubmit={handleAddNews} className="space-y-4 text-xs text-stone-600">
                    <div>
                      <label className="block font-bold mb-1">Headline TITLE *</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Science Fair winners announced" 
                        value={newNewsTitle}
                        onChange={(e) => setNewNewsTitle(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 focus:outline-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold mb-1">Headline Type</label>
                        <select 
                          value={newNewsType}
                          onChange={(e) => setNewNewsType(e.target.value as any)}
                          className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 focus:outline-none"
                        >
                          <option value="News">News</option>
                          <option value="Event">Event</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-bold mb-1">Display Stamp Date</label>
                        <input 
                          type="text" 
                          placeholder="e.g. June 15, 2026" 
                          value={newNewsDate}
                          onChange={(e) => setNewNewsDate(e.target.value)}
                          className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold mb-1">Image Asset Link (URL)</label>
                      <input 
                        type="text" 
                        value={newNewsImg}
                        onChange={(e) => setNewNewsImg(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 font-mono"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-bold mb-1">Announcement Copywriter text</label>
                      <textarea 
                        rows={3}
                        value={newNewsContent}
                        onChange={(e) => setNewNewsContent(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 focus:outline-none"
                        required
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-3 bg-brand-blue hover:bg-brand-blue-light text-white rounded-xl font-bold cursor-pointer transition"
                    >
                      Publish Announcement
                    </button>
                  </form>

                  <div className="border-t border-stone-100 pt-4 space-y-2 text-xs">
                    <h4 className="font-bold text-brand-blue">Active Announcements ({newsEvents.length}):</h4>
                    <div className="max-h-[160px] overflow-y-auto space-y-1.5 pr-1">
                      {newsEvents.map(item => (
                        <div key={item.id} className="flex justify-between items-center bg-stone-50 p-2 rounded border border-stone-150">
                          <div>
                            <span className="font-bold block text-brand-blue">{item.title}</span>
                            <span className="text-[10px] text-stone-400 block">{item.type} | {item.date}</span>
                          </div>
                          <button onClick={() => handleNewsDelete(item.id)} className="p-1 text-rose-500 hover:bg-rose-100 rounded">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2. Photo Gallery Editor */}
                <div className="lg:col-span-6 bg-white rounded-3xl border border-stone-200 p-6 space-y-6">
                  <div className="border-b border-stone-100 pb-2">
                    <h3 className="font-display font-extrabold text-sm text-brand-blue">
                      Add Assets to School Portfolio Gallery
                    </h3>
                  </div>

                  <form onSubmit={handleAddPhoto} className="space-y-4 text-xs text-stone-600">
                    <div>
                      <label className="block font-bold mb-1">Image Caption TITLE *</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Science exhibition workshop matches" 
                        value={newPhotoTitle}
                        onChange={(e) => setNewPhotoTitle(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-bold mb-1">Asset Category</label>
                      <select 
                        value={newPhotoCat}
                        onChange={(e) => setNewPhotoCat(e.target.value as any)}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 focus:outline-none"
                      >
                        <option value="Campus">Campus & Infrastructure</option>
                        <option value="Events">Milestone Events</option>
                        <option value="Sports">Sports Championships</option>
                        <option value="Cultural">Cultural stage celebrations</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold mb-1">Image Portfolio Asset URL link</label>
                      <input 
                        type="text" 
                        value={newPhotoImg}
                        onChange={(e) => setNewPhotoImg(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 font-mono"
                        required
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-3 bg-brand-blue hover:bg-brand-blue-light text-white rounded-xl font-bold cursor-pointer transition"
                    >
                      Publish Portfolio Asset
                    </button>
                  </form>

                  <div className="border-t border-stone-100 pt-4 space-y-2 text-xs">
                    <h4 className="font-bold text-brand-blue">Active Gallery Objects ({galleryItems.length}):</h4>
                    <div className="max-h-[160px] overflow-y-auto space-y-1.5 pr-1">
                      {galleryItems.map(item => (
                        <div key={item.id} className="flex justify-between items-center bg-stone-50 p-2 rounded border border-stone-150">
                          <div>
                            <span className="font-bold block text-brand-blue">{item.title}</span>
                            <span className="text-[10px] text-stone-400 block">{item.category}</span>
                          </div>
                          <button onClick={() => handlePhotoDelete(item.id)} className="p-1 text-rose-500 hover:bg-rose-100 rounded">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: SYSTEM REPORTS & AUDIT LOGS */}
          {activeTab === 'reports' && (
            <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 space-y-6 text-left animate-fade-in font-sans">
              <div className="border-b border-stone-100 pb-3 flex justify-between items-center flex-wrap gap-2">
                <div>
                  <h3 className="font-display font-black text-lg text-brand-blue">
                    Security Activity Logs & Reports
                  </h3>
                  <p className="text-stone-400 text-xs">A comprehensive attribute-based audit tracker documenting administrative changes.</p>
                </div>
                <button
                  onClick={refreshLogsList}
                  className="px-3.5 py-1.5 bg-stone-100 hover:bg-stone-200 rounded-xl text-stone-600 text-xs font-bold font-mono border border-stone-200 flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-brand-gold animate-spin" /> Synchronize Logs
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-brand-blue text-white uppercase tracking-wider font-mono">
                      <th className="py-3 px-4">Stamps time</th>
                      <th className="py-3 px-4">Officer User</th>
                      <th className="py-3 px-4">Action Token</th>
                      <th className="py-3 px-4">Action description details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-stone-600 font-mono select-none">
                    {systemLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-stone-50/50">
                        <td className="py-3 px-4 text-stone-400 text-[10px]">{new Date(log.timestamp).toLocaleString()}</td>
                        <td className="py-3 px-4 text-brand-blue-light">{log.userEmail}</td>
                        <td className="py-3 px-4 font-bold text-amber-600">{log.action}</td>
                        <td className="py-3 px-4">{log.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SIMULATED EMAIL REPLYING MODAL OVERLAY */}
          {replyTargetInquiry && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={() => setReplyTargetInquiry(null)}>
              <div className="relative max-w-lg w-full bg-white rounded-3xl overflow-hidden text-left p-6 sm:p-8 space-y-6 border border-brand-gold/30 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="border-b border-stone-100 pb-3">
                  <h3 className="font-display font-black text-lg text-brand-blue">
                    Replying to Inquiry #{replyTargetInquiry.id}
                  </h3>
                  <p className="text-stone-400 text-xs">Recipient: <b>{replyTargetInquiry.parentName}</b> &lt;{replyTargetInquiry.email}&gt;</p>
                </div>

                {replySuccessMessage ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl text-center space-y-2 animate-fade-in">
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                    <p className="font-bold">{replySuccessMessage}</p>
                  </div>
                ) : (
                  <form onSubmit={executeSimulatedReplySubmit} className="space-y-4 text-xs text-stone-600">
                    <div>
                      <label className="block font-bold mb-1">Mail Subject Cover *</label>
                      <input 
                        type="text" 
                        value={replySubject}
                        onChange={(e) => setReplySubject(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 font-sans focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-bold mb-1">Email Body Content Message *</label>
                      <textarea 
                        value={replyMessage}
                        onChange={(e) => setReplyMessage(e.target.value)}
                        rows={6}
                        className="w-full bg-stone-50 border border-stone-300 rounded-xl p-3 font-sans focus:outline-none leading-relaxed"
                        required
                      />
                    </div>

                    <div className="flex gap-2 justify-end pt-2">
                      <button 
                        type="button" 
                        onClick={() => setReplyTargetInquiry(null)}
                        className="px-4 py-2 bg-stone-100 hover:bg-stone-200 font-bold rounded-lg transition text-stone-600 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit" 
                        className="px-4 py-2 bg-brand-blue hover:bg-brand-blue-light text-white font-bold rounded-lg transition cursor-pointer flex items-center gap-1"
                      >
                        Send Email Reply
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
