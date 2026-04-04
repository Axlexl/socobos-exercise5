// constants/firebaseConfig.ts
// @ts-ignore
import { initializeApp } from "firebase/app";
// @ts-ignore
import { getAuth } from "firebase/auth";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// @ts-ignore
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA5HWBxEQuFa1m0D8irzKm_REy06GDjgec",
  authDomain: "exercise7-6218a.firebaseapp.com",
  projectId: "exercise7-6218a",
  storageBucket: "exercise7-6218a.appspot.com", // Fixed value
  messagingSenderId: "676985916202",
  appId: "1:676985916202:web:4dfdb2fa24cc1dc9e6ac53",
  measurementId: "G-7103MTY4JG",
  webClientId:
    "676985916202-4vlp8ltk8ldrv1lg8l003mucg5iua98u.apps.googleusercontent.com", // Add your Google OAuth Web Client ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Optionally initialize Analytics (web only)
import { getAnalytics } from "firebase/analytics";
let analytics;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
// Initialize Firestore
export const db = getFirestore(app);
