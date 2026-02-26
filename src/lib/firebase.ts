import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : (firebaseConfig.apiKey ? initializeApp(firebaseConfig) : null);

// Safely handle Auth initialization for local preview without keys
let auth: any;
if (app) {
    auth = getAuth(app);
} else {
    console.warn("⚠️ Firebase credentials missing. Authentication features are disabled. Check .env.local");
    // Provide a dummy auth object that doesn't crash the app
    auth = {
        currentUser: null,
        onAuthStateChanged: (cb: any) => {
            cb(null);
            return () => { };
        }
    };
}

export { auth };
