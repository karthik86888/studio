// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "arcadia-1xr0d",
  "appId": "1:697498898301:web:319b0c3faadb601cdd0614",
  "storageBucket": "arcadia-1xr0d.appspot.com",
  "apiKey": "AIzaSyCabsvLEJ3JAUyWd-ASvurePDnUzqefAK0",
  "authDomain": "arcadia-1xr0d.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "697498898301"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
