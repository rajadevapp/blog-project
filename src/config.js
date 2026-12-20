import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA5yE370NX-1pY8vRQ5keUaBjJiiNSCJME",
  authDomain: "blog-project-aefff.firebaseapp.com",
  projectId: "blog-project-aefff",
  storageBucket: "blog-project-aefff.firebasestorage.app",
  messagingSenderId: "779738281023",
  appId: "1:779738281023:web:d8e1770d55f47a373d348a",
  measurementId: "G-88TQW8LD80"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth  = getAuth(app);
