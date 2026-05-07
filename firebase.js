// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBVW8m5mG8Mp5KTLOjPlCeGZSjJyOVl_Ac",
  authDomain: "panitikan-dea3f.firebaseapp.com",
  projectId: "panitikan-dea3f",
  storageBucket: "panitikan-dea3f.firebasestorage.app",
  messagingSenderId: "656867521564",
  appId: "1:656867521564:web:8d60fdba7185012e895bd9",
  measurementId: "G-077XG3JMDV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);