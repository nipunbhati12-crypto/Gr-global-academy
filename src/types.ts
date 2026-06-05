/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Inquiry {
  id: string;
  studentName: string;
  dateOfBirth: string;
  currentClass: string;
  parentName: string;
  mobileNumber: string;
  email: string;
  classApplyingFor: string;
  address: string;
  message: string;
  status: 'New' | 'Contacted' | 'Closed';
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Admission {
  id: string;
  studentName: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  classApplyingFor: string;
  previousSchool?: string;
  parentName: string;
  mobileNumber: string;
  email: string;
  address: string;
  requiredDocuments: string[]; // List of mock documents uploaded or checked
  status: 'Pending' | 'Approved' | 'Rejected';
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CMSContent {
  id: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutText: string;
  vision: string;
  mission: string;
  principalMessage: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  updatedAt: string;
}

export interface NewsEvent {
  id: string;
  title: string;
  date: string;
  type: 'News' | 'Event';
  content: string;
  imageUrl: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Events' | 'Campus' | 'Sports' | 'Cultural';
  imageUrl: string;
  videoUrl?: string; // Optional YouTube or visual link
  createdAt: string;
}

export interface AdminUser {
  email: string;
  role: 'SuperAdmin' | 'AdmissionOfficer' | 'Staff';
  name: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  userEmail: string;
  action: string;
  details: string;
}
