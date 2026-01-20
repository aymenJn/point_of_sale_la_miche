// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBX4HvS33Xdrh7hrF471p6tjQeTBwoPtiQ",
  authDomain: "lamiche-d3c5e.firebaseapp.com",
  projectId: "lamiche-d3c5e",
  storageBucket: "lamiche-d3c5e.firebasestorage.app",
  messagingSenderId: "367352420602",
  appId: "1:367352420602:web:aaf5861c81c718f2dc1143"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const firestoredb = getFirestore(app);
