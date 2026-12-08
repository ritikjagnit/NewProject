
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
    getAuth,
    GoogleAuthProvider
} from "firebase/auth";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCdeM3sHnVdNdF1CG9aHC31m-_igxFy7AE",
    authDomain: "fir-edc39.firebaseapp.com",
    projectId: "fir-edc39",
    storageBucket: "fir-edc39.firebasestorage.app",
    messagingSenderId: "692972466243",
    appId: "1:692972466243:web:7b2f02e147d4b7dae5a4f6",
    measurementId: "G-WFP7H9YJHF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics
const analytics = getAnalytics(app);

// Initialize Authentication
export const auth = getAuth(app);

// Google Authentication Provider
export const googleProvider = new GoogleAuthProvider();

export { analytics };

export default app;
