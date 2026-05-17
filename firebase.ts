import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Get config from env variables (VITE_FIREBASE_...)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCl4qZZnb88Ymop04SLxjo4HhGIS2zUdzo",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "velococoa-app.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "velococoa-app",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "velococoa-app.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "784284775202",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:784284775202:web:0588db452e98b7d5e12b7b",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
