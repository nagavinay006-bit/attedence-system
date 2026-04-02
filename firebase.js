// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDH41lDFeNvzmCLFoivgBH7pfUOnUiQhW8",
  authDomain: "attendance-vinay.firebaseapp.com",
  projectId: "attendance-vinay",
  storageBucket: "attendance-vinay.appspot.com",
  messagingSenderId: "517763772368",
  appId: "1:517763772368:web:714bf0147f806d16f913d5",
  measurementId: "G-0XXG3BXFNG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);