/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, signOut as fbSignOut } from 'firebase/auth';
import { getFirestore, doc, getDoc, getDocs, collection, setDoc, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Inquiry, Admission, CMSContent, NewsEvent, GalleryItem, ActivityLog } from '../types';
import firebaseConfig from '../../firebase-applet-config.json';

// Detect if Firebase configuration is a dummy placeholder or actual custom setup
const isRealFirebase = 
  firebaseConfig && 
  firebaseConfig.projectId && 
  firebaseConfig.projectId !== 'placeholder-project-id' &&
  firebaseConfig.apiKey !== 'placeholder-key';

let app;
let db: any = null;
let auth: any = null;

if (isRealFirebase) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app, firebaseConfig.firestoreDatabaseId || '(default)');
    auth = getAuth(app);
    console.log("Firebase initialized successfully with real configuration.");
  } catch (err) {
    console.warn("Failed to initialize Firebase with real config. Demoting to offline fallback.", err);
  }
} else {
  console.log("Using local-storage-backed database engine (No Firebase config loaded).");
}

// Ensure database keys are set in LocalStorage so a smooth demo works instantly
const INITIAL_CMS_CONTENT: CMSContent = {
  id: 'global-custom-content',
  heroHeadline: 'Empowering Minds, Shaping Futures',
  heroSubheadline: 'Welcome to GR. Global Academy – Excellence in Education, Innovation, and Student success.',
  aboutText: 'GR. Global Academy is a premier co-educational institution dedicated to providing high-quality, holistic, and value-based education. Established with a vision to nurture global citizens, we integrate traditional moral values with futuristic modern smart learning techniques. Our progressive curriculum nurtures critical thinking, creative exploration, and ethical development in every child.',
  vision: 'To be a global benchmark for academic excellence, character building, and innovation, nurturing compassionate, socially responsible leaders of tomorrow.',
  mission: 'To provide a stimulating learning environment that fosters academic growth, physical health, psychological well-being, and social responsibility.',
  principalMessage: 'Dear Parents, Guardians, and Students,\n\nWelcome to GR. Global Academy. I believe that education is not merely the acquisition of knowledge but a lifelong journey of character formulation, intellectual exploration, and self-discovery.\n\nOur committed faculty and modern smart infrastructure aim to push boundaries, empowering students to challenge conventional views and innovate. We seek to foster an open-minded, collaborative community where every student feels valued and excited to succeed.\n\nWarm regards,\nDr. Susan Taylor, Principal\nGR. Global Academy',
  contactEmail: 'admissions@grglobal.edu',
  contactPhone: '+1 (555) 732-2300',
  contactAddress: '742 Education Parkway, Academic Block A, Metropolis, NY 10023',
  updatedAt: new Date().toISOString()
};

const INITIAL_NEWS_EVENTS: NewsEvent[] = [
  {
    id: 'news-1',
    title: 'Admissions Open for Academic Year 2026-2027',
    date: 'June 10, 2026',
    type: 'News',
    content: 'Registration process is now live for Nursery through Class XII. Limited seats are available for early bird entries.',
    imageUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=600',
    createdAt: new Date().toISOString()
  },
  {
    id: 'news-2',
    title: 'Academy Annual Sports Meet 2026',
    date: 'June 25, 2026',
    type: 'Event',
    content: 'Our annual multi-sports athletic championship, bringing together teams across five modern disciplines. Parents welcome!',
    imageUrl: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?auto=format&fit=crop&q=80&w=600',
    createdAt: new Date().toISOString()
  },
  {
    id: 'news-3',
    title: 'Smart STEM Laboratory Inaugrated',
    date: 'May 28, 2026',
    type: 'News',
    content: 'The academy opened state-of-the-art robotic workspace and coding systems for student innovative workshops.',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600',
    createdAt: new Date().toISOString()
  }
];

const INITIAL_GALLERY: GalleryItem[] = [
  { id: 'g-1', title: 'Smart Senior Science Lab', category: 'Campus', imageUrl: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=800', createdAt: new Date().toISOString() },
  { id: 'g-2', title: 'Under-16 Football Champions', category: 'Sports', imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800', createdAt: new Date().toISOString() },
  { id: 'g-3', title: 'Annual Cultural Stage Drama', category: 'Cultural', imageUrl: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&q=80&w=800', createdAt: new Date().toISOString() },
  { id: 'g-4', title: 'Primary School Art Workshop', category: 'Events', imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800', createdAt: new Date().toISOString() },
  { id: 'g-5', title: 'State-of-the-art Library Interior', category: 'Campus', imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800', createdAt: new Date().toISOString() },
  { id: 'g-6', title: 'Basketball Inter-house Matches', category: 'Sports', imageUrl: 'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&q=80&w=800', createdAt: new Date().toISOString() }
];

const getLocalStorageItem = (key: string, defaultValue: any) => {
  const value = localStorage.getItem(key);
  if (!value) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(value);
  } catch (e) {
    return defaultValue;
  }
};

// Error hander as required by firebase skill rules
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid || null,
      email: auth?.currentUser?.email || null,
      emailVerified: auth?.currentUser?.emailVerified || null,
    },
    operationType,
    path
  };
  console.error('Firestore Secure Log Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// ---------------- LOCAL STORAGE DB HELPERS ----------------
const updateLocalCMS = (data: CMSContent) => {
  localStorage.setItem('gr_cms_content', JSON.stringify(data));
};
const getLocalInquiries = (): Inquiry[] => getLocalStorageItem('gr_inquiries', []);
const updateLocalInquiries = (data: Inquiry[]) => localStorage.setItem('gr_inquiries', JSON.stringify(data));

const getLocalAdmissions = (): Admission[] => getLocalStorageItem('gr_admissions', []);
const updateLocalAdmissions = (data: Admission[]) => localStorage.setItem('gr_admissions', JSON.stringify(data));

const getLocalNews = (): NewsEvent[] => getLocalStorageItem('gr_news_events', INITIAL_NEWS_EVENTS);
const updateLocalNews = (data: NewsEvent[]) => localStorage.setItem('gr_news_events', JSON.stringify(data));

const getLocalGallery = (): GalleryItem[] => getLocalStorageItem('gr_gallery', INITIAL_GALLERY);
const updateLocalGallery = (data: GalleryItem[]) => localStorage.setItem('gr_gallery', JSON.stringify(data));

const getLocalLogs = (): ActivityLog[] => getLocalStorageItem('gr_logs', [
  { id: 'log-1', timestamp: new Date(Date.now() - 3600000).toISOString(), userEmail: 'admin@grglobal.edu', action: 'CMS_UPDATE', details: 'Updated school tagline on hero section' }
]);
const updateLocalLogs = (data: ActivityLog[]) => localStorage.setItem('gr_logs', JSON.stringify(data));

// Add a simple action logging helper
export const logActivity = (user: string, action: string, details: string) => {
  const newLog: ActivityLog = {
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    userEmail: user,
    action,
    details
  };
  const currentLogs = getLocalLogs();
  updateLocalLogs([newLog, ...currentLogs].slice(0, 50)); // limit 50 logs
};

// ---------------- MASTER ADAPTER INTERFACE ----------------
export const dbService = {
  isCloudMode: () => {
    return isRealFirebase;
  },

  // 1. Core CMS Dynamic Text
  getCMSContent: async (): Promise<CMSContent> => {
    if (isRealFirebase && db) {
      try {
        const docRef = doc(db, 'cms_content', 'global-custom-content');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          return docSnap.data() as CMSContent;
        } else {
          // Provision default content in firestore
          await setDoc(docRef, INITIAL_CMS_CONTENT);
          return INITIAL_CMS_CONTENT;
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, 'cms_content/global-custom-content');
      }
    }
    return getLocalStorageItem('gr_cms_content', INITIAL_CMS_CONTENT);
  },

  updateCMSContent: async (content: CMSContent, userEmail: string = 'admin@grglobal.edu'): Promise<void> => {
    const updated = { ...content, updatedAt: new Date().toISOString() };
    if (isRealFirebase && db) {
      try {
        await setDoc(doc(db, 'cms_content', 'global-custom-content'), updated);
        logActivity(userEmail, 'CMS_UPDATE', 'Updated global CMS website configs in Cloud Database');
        return;
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'cms_content/global-custom-content');
      }
    }
    updateLocalCMS(updated);
    logActivity(userEmail, 'CMS_UPDATE', 'Updated global CMS website configs (Local Storage)');
  },

  // 2. Inquiries Management
  submitInquiry: async (inquiryData: Omit<Inquiry, 'id' | 'status' | 'createdAt' | 'updatedAt'>): Promise<Inquiry> => {
    const newInquiry: Inquiry = {
      ...inquiryData,
      id: `inq-${Date.now()}`,
      status: 'New',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (isRealFirebase && db) {
      try {
        await setDoc(doc(db, 'inquiries', newInquiry.id), newInquiry);
        return newInquiry;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'inquiries/' + newInquiry.id);
      }
    }

    const current = getLocalInquiries();
    updateLocalInquiries([newInquiry, ...current]);
    return newInquiry;
  },

  getInquiries: async (): Promise<Inquiry[]> => {
    if (isRealFirebase && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'inquiries'));
        const list: Inquiry[] = [];
        querySnapshot.forEach((doc) => {
          list.push(doc.data() as Inquiry);
        });
        return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'inquiries');
      }
    }
    return getLocalInquiries().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  updateInquiryStatus: async (id: string, status: 'New' | 'Contacted' | 'Closed', notes?: string, userEmail: string = 'admin@grglobal.edu'): Promise<void> => {
    if (isRealFirebase && db) {
      try {
        const docRef = doc(db, 'inquiries', id);
        await updateDoc(docRef, { 
          status, 
          adminNotes: notes || '', 
          updatedAt: new Date().toISOString() 
        });
        logActivity(userEmail, 'INQUIRY_STATUS', `Updated Inquiry ${id} status to ${status}`);
        return;
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, 'inquiries/' + id);
      }
    }

    const list = getLocalInquiries();
    const updated = list.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status,
          adminNotes: notes || item.adminNotes || '',
          updatedAt: new Date().toISOString()
        };
      }
      return item;
    });
    updateLocalInquiries(updated);
    logActivity(userEmail, 'INQUIRY_STATUS', `Updated Inquiry ${id} status to ${status} (Local)`);
  },

  deleteInquiry: async (id: string, userEmail: string = 'admin@grglobal.edu'): Promise<void> => {
    if (isRealFirebase && db) {
      try {
        await deleteDoc(doc(db, 'inquiries', id));
        logActivity(userEmail, 'INQUIRY_DELETE', `Deleted Inquiry record ${id}`);
        return;
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, 'inquiries/' + id);
      }
    }
    const list = getLocalInquiries();
    updateLocalInquiries(list.filter(item => item.id !== id));
    logActivity(userEmail, 'INQUIRY_DELETE', `Deleted Inquiry record ${id} (Local)`);
  },

  // 3. Admission Applications
  submitAdmission: async (admissionData: Omit<Admission, 'id' | 'status' | 'createdAt' | 'updatedAt'>): Promise<Admission> => {
    const newAdmission: Admission = {
      ...admissionData,
      id: `adm-${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (isRealFirebase && db) {
      try {
        await setDoc(doc(db, 'admissions', newAdmission.id), newAdmission);
        return newAdmission;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'admissions/' + newAdmission.id);
      }
    }

    const current = getLocalAdmissions();
    updateLocalAdmissions([newAdmission, ...current]);
    return newAdmission;
  },

  getAdmissions: async (): Promise<Admission[]> => {
    if (isRealFirebase && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'admissions'));
        const list: Admission[] = [];
        querySnapshot.forEach((doc) => {
          list.push(doc.data() as Admission);
        });
        return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'admissions');
      }
    }
    return getLocalAdmissions().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  updateAdmissionStatus: async (id: string, status: 'Pending' | 'Approved' | 'Rejected', notes?: string, userEmail: string = 'admin@grglobal.edu'): Promise<void> => {
    if (isRealFirebase && db) {
      try {
        const docRef = doc(db, 'admissions', id);
        await updateDoc(docRef, { 
          status, 
          adminNotes: notes || '', 
          updatedAt: new Date().toISOString() 
        });
        logActivity(userEmail, 'ADMISSION_STATUS', `Updated Admission ${id} status to ${status}`);
        return;
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, 'admissions/' + id);
      }
    }

    const list = getLocalAdmissions();
    const updated = list.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status,
          adminNotes: notes || item.adminNotes || '',
          updatedAt: new Date().toISOString()
        };
      }
      return item;
    });
    updateLocalAdmissions(updated);
    logActivity(userEmail, 'ADMISSION_STATUS', `Updated Admission ${id} status to ${status} (Local)`);
  },

  // 4. News & Events CMS
  getNewsEvents: async (): Promise<NewsEvent[]> => {
    if (isRealFirebase && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'news_events'));
        const list: NewsEvent[] = [];
        querySnapshot.forEach((doc) => {
          list.push(doc.data() as NewsEvent);
        });
        if (list.length > 0) return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'news_events');
      }
    }
    return getLocalNews().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  addNewsEvent: async (item: Omit<NewsEvent, 'id' | 'createdAt'>, userEmail: string = 'admin@grglobal.edu'): Promise<NewsEvent> => {
    const newItem: NewsEvent = {
      ...item,
      id: `news-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    if (isRealFirebase && db) {
      try {
        await setDoc(doc(db, 'news_events', newItem.id), newItem);
        logActivity(userEmail, 'NEWS_ADD', `Added news announcement: "${newItem.title}"`);
        return newItem;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'news_events/' + newItem.id);
      }
    }
    const current = getLocalNews();
    updateLocalNews([newItem, ...current]);
    logActivity(userEmail, 'NEWS_ADD', `Added news: "${newItem.title}" (Local)`);
    return newItem;
  },

  deleteNewsEvent: async (id: string, userEmail: string = 'admin@grglobal.edu'): Promise<void> => {
    if (isRealFirebase && db) {
      try {
        await deleteDoc(doc(db, 'news_events', id));
        logActivity(userEmail, 'NEWS_DELETE', `Deleted News item ${id}`);
        return;
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, 'news_events/' + id);
      }
    }
    const current = getLocalNews();
    updateLocalNews(current.filter(item => item.id !== id));
    logActivity(userEmail, 'NEWS_DELETE', `Deleted News item ${id} (Local)`);
  },

  // 5. Gallery
  getGalleryItems: async (): Promise<GalleryItem[]> => {
    if (isRealFirebase && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'gallery_items'));
        const list: GalleryItem[] = [];
        querySnapshot.forEach((doc) => {
          list.push(doc.data() as GalleryItem);
        });
        if (list.length > 0) return list;
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'gallery_items');
      }
    }
    return getLocalGallery();
  },

  addGalleryItem: async (item: Omit<GalleryItem, 'id' | 'createdAt'>, userEmail: string = 'admin@grglobal.edu'): Promise<GalleryItem> => {
    const newItem: GalleryItem = {
      ...item,
      id: `g-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    if (isRealFirebase && db) {
      try {
        await setDoc(doc(db, 'gallery_items', newItem.id), newItem);
        logActivity(userEmail, 'GALLERY_ADD', `Added photo to gallery titled "${newItem.title}"`);
        return newItem;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'gallery_items/' + newItem.id);
      }
    }
    const current = getLocalGallery();
    updateLocalGallery([...current, newItem]);
    logActivity(userEmail, 'GALLERY_ADD', `Added photo titled "${newItem.title}" (Local)`);
    return newItem;
  },

  deleteGalleryItem: async (id: string, userEmail: string = 'admin@grglobal.edu'): Promise<void> => {
    if (isRealFirebase && db) {
      try {
        await deleteDoc(doc(db, 'gallery_items', id));
        logActivity(userEmail, 'GALLERY_DELETE', `Removed Photo item ${id}`);
        return;
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, 'gallery_items/' + id);
      }
    }
    const current = getLocalGallery();
    updateLocalGallery(current.filter(item => item.id !== id));
    logActivity(userEmail, 'GALLERY_DELETE', `Removed Photo item ${id} (Local)`);
  },

  // 6. Logs (System activity log for admin logs)
  getActivityLogs: async (): Promise<ActivityLog[]> => {
    return getLocalLogs();
  }
};

// Simple Mock Google login & authentication simulation
export const authService = {
  signInMock: async (email: string, name: string, role: 'SuperAdmin' | 'AdmissionOfficer' | 'Staff' = 'Staff') => {
    const user = { email, name, role };
    localStorage.setItem('gr_logged_user', JSON.stringify(user));
    logActivity(email, 'USER_LOGIN', `Logged in successfully as role: ${role}`);
    return user;
  },
  getLoggedUser: () => {
    const user = localStorage.getItem('gr_logged_user');
    return user ? JSON.parse(user) : null;
  },
  signOut: () => {
    const user = authService.getLoggedUser();
    if (user) {
      logActivity(user.email, 'USER_LOGOUT', `Logged out from administrators session`);
    }
    localStorage.removeItem('gr_logged_user');
  }
};
