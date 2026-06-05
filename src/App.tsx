/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import AcademicsView from './components/AcademicsView';
import AdmissionsView from './components/AdmissionsView';
import GalleryView from './components/GalleryView';
import ContactView from './components/ContactView';
import AdminPanel from './components/AdminPanel';
import { dbService, authService } from './lib/firebase';
import { CMSContent, NewsEvent, GalleryItem, Inquiry, Admission, AdminUser } from './types';
import { RefreshCw, GraduationCap } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [loading, setLoading] = useState<boolean>(true);

  // Core collections states
  const [cmsData, setCmsData] = useState<CMSContent | null>(null);
  const [newsEvents, setNewsEvents] = useState<NewsEvent[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);

  // Dynamic refresh counters to optimize useEffect dependencies
  const [inquiryTrigger, setInquiryTrigger] = useState<number>(0);
  const [admissionTrigger, setAdmissionTrigger] = useState<number>(0);
  const [newsTrigger, setNewsTrigger] = useState<number>(0);
  const [galleryTrigger, setGalleryTrigger] = useState<number>(0);

  // 1. Initial boot data loading
  useEffect(() => {
    async function loadInitialData() {
      try {
        setLoading(true);
        
        // Load logged user profile
        const activeUser = authService.getLoggedUser();
        setAdminUser(activeUser);

        // Fetch CMS, Announcements & Galleries
        const content = await dbService.getCMSContent();
        setCmsData(content);

        const news = await dbService.getNewsEvents();
        setNewsEvents(news);

        const gallery = await dbService.getGalleryItems();
        setGalleryItems(gallery);
      } catch (err) {
        console.error("Critical error loading school credentials: ", err);
      } finally {
        setLoading(false);
      }
    }
    loadInitialData();
  }, []);

  // 2. Fetch or sync Administrative tables
  useEffect(() => {
    async function syncAdminTables() {
      if (!adminUser) return;
      try {
        const inqList = await dbService.getInquiries();
        setInquiries(inqList);

        const admList = await dbService.getAdmissions();
        setAdmissions(admList);
      } catch (err) {
        console.error("Dashboard synchronization issue: ", err);
      }
    }
    syncAdminTables();
  }, [adminUser, inquiryTrigger, admissionTrigger]);

  // 3. Sync independent News/Gallery items
  useEffect(() => {
    async function syncMediaTables() {
      try {
        const news = await dbService.getNewsEvents();
        setNewsEvents(news);
      } catch (e) {
        console.error(e);
      }
    }
    syncMediaTables();
  }, [newsTrigger]);

  useEffect(() => {
    async function syncGalleryTables() {
      try {
        const gallery = await dbService.getGalleryItems();
        setGalleryItems(gallery);
      } catch (e) {
        console.error(e);
      }
    }
    syncGalleryTables();
  }, [galleryTrigger]);

  const handleSignIn = (user: AdminUser) => {
    setAdminUser(user);
    // Force immediate sync
    setInquiryTrigger(prev => prev + 1);
  };

  const handleSignOut = () => {
    authService.signOut();
    setAdminUser(null);
    setInquiries([]);
    setAdmissions([]);
    // Direct back home on logout
    if (currentView === 'admin') {
      setCurrentView('home');
    }
  };

  // Rendering Loader screen
  if (loading || !cmsData) {
    return (
      <div className="min-h-screen bg-brand-blue flex flex-col justify-center items-center text-white" id="initial-loading-splash">
        <div className="space-y-6 text-center">
          <div className="w-20 h-20 bg-brand-gold rounded-sm mx-auto flex items-center justify-center shadow-2xl border border-white/20 animate-pulse">
            <GraduationCap className="w-12 h-12 text-brand-blue" />
          </div>
          <div className="space-y-2">
            <h1 className="font-sans text-xl font-bold tracking-widest text-brand-gold uppercase">
              GR. Global Academy
            </h1>
            <p className="text-stone-300 font-mono text-[10px] flex items-center gap-2 justify-center uppercase">
              <RefreshCw className="w-3.5 h-3.5 text-brand-gold animate-spin" />
              Synchronizing School Database & CMS Content...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Active View router mapping
  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return (
          <HomeView 
            cmsData={cmsData} 
            newsEvents={newsEvents} 
            setCurrentView={setCurrentView} 
          />
        );
      case 'about':
        return <AboutView cmsData={cmsData} />;
      case 'academics':
        return <AcademicsView />;
      case 'admissions':
        return <AdmissionsView />;
      case 'gallery':
        return <GalleryView galleryItems={galleryItems} />;
      case 'contact':
        return (
          <ContactView 
            contactEmail={cmsData.contactEmail}
            contactPhone={cmsData.contactPhone}
            contactAddress={cmsData.contactAddress}
          />
        );
      case 'admin':
        return (
          <AdminPanel 
            cmsData={cmsData}
            onCMSUpdate={(updated) => setCmsData(updated)}
            inquiries={inquiries}
            onInquiriesUpdate={() => setInquiryTrigger(p => p + 1)}
            admissions={admissions}
            onAdmissionsUpdate={() => setAdmissionTrigger(p => p + 1)}
            newsEvents={newsEvents}
            onNewsEventsUpdate={() => setNewsTrigger(p => p + 1)}
            galleryItems={galleryItems}
            onGalleryItemsUpdate={() => setGalleryTrigger(p => p + 1)}
            adminUser={adminUser}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
          />
        );
      default:
        return (
          <HomeView 
            cmsData={cmsData} 
            newsEvents={newsEvents} 
            setCurrentView={setCurrentView} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between" id="applet-viewport">
      <Navbar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        adminUser={adminUser}
        onSignOut={handleSignOut}
      />
      
      {/* Main Container */}
      <main className="flex-1 bg-stone-50 select-text">
        {renderActiveView()}
      </main>

      <Footer setCurrentView={setCurrentView} />
    </div>
  );
}
