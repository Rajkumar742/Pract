// Import the functions you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";   // ✅ required

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyA96CclgeApoV-DhaEXYPGvht7eeh362sA",
  authDomain: "newloginapp-cf4ff.firebaseapp.com",
  projectId: "newloginapp-cf4ff",
  storageBucket: "newloginapp-cf4ff.firebasestorage.app",
  messagingSenderId: "849934703426",
  appId: "1:849934703426:web:40034af3c5897cc16706db",
  measurementId: "G-YY13JKSVJX"
};

// Initialize Firebase (ONLY ONCE)
const app = initializeApp(firebaseConfig);

// Export auth
export const auth = getAuth(app);