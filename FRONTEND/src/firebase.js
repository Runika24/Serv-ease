
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD6UaaIRWQ7b_wzBVQip0SHMbDRtinTDD0",
  authDomain: "servseva-8a4c8.firebaseapp.com",
  projectId: "servseva-8a4c8",
  storageBucket: "servseva-8a4c8.firebasestorage.app",
  messagingSenderId: "873458009370",
  appId: "1:873458009370:web:6cf51b456bb8d3d5fa58a3",
  measurementId: "G-7E9CD08E6R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app); 
