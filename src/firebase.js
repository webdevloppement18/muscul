// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDoxdXOzvTohCdTVVaX8iq-xrnqg4L1k0g",
  authDomain: "musculation-6a0ea.firebaseapp.com",
  projectId: "musculation-6a0ea",
  storageBucket: "musculation-6a0ea.firebasestorage.app",
  messagingSenderId: "1063354512804",
  appId: "1:1063354512804:web:159fc55001a1e65180fd31"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);