// Firebase configuration and initialization

import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';
import { getAnalytics, isSupported as analyticsSupported } from 'firebase/analytics';

// Validate required environment variables
const requiredEnvVars = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_APP_ID',
] as const;

const missingVars = requiredEnvVars.filter(
  (key) => !import.meta.env[key]
);

if (missingVars.length > 0 && import.meta.env.DEV) {
  console.warn(
    `[Firebase] Missing environment variables: ${missingVars.join(', ')}. ` +
    'Check your .env file. Using fallback values for development.'
  );
}

// Firebase configuration from .env
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'YOUR_API_KEY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_SENDER_ID',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'YOUR_APP_ID',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Log config in development (without sensitive data)
if (import.meta.env.DEV) {
  console.log('[Firebase] Initializing with project:', firebaseConfig.projectId);
}

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Export authentication service
export const auth = getAuth(app);

// Export Firestore database
export const db = getFirestore(app);

// Export Google Auth Provider (used by authService)
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Enable offline persistence for Firestore
// This allows the app to work offline and sync when back online
enableIndexedDbPersistence(db).catch((err: any) => {
  if (err.code === 'failed-precondition') {
    // Multiple tabs open, persistence can only be enabled in one tab at a time
    console.warn('[Firestore] Offline persistence unavailable: multiple tabs open');
  } else if (err.code === 'unimplemented') {
    // The current browser doesn't support persistence
    console.warn('[Firestore] Offline persistence unavailable: browser not supported');
  } else {
    console.error('[Firestore] Offline persistence error:', err);
  }
});

// Optional: Initialize Analytics if measurementId is provided and supported
export let analytics: ReturnType<typeof getAnalytics> | null = null;
if (firebaseConfig.measurementId && typeof window !== 'undefined') {
  analyticsSupported()
    .then((supported) => {
      if (supported) {
        try {
          analytics = getAnalytics(app);
          console.log('[Firebase] Analytics initialized');
        } catch (err) {
          console.warn('[Firebase] Analytics init failed:', err);
        }
      }
    })
    .catch(() => {
      // Ignore analytics support errors
    });
}

export default app;