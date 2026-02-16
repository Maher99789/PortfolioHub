// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBMvUIh-uQVY36Ln1STrNhPAGvJ-5C4yQo",
  authDomain: "portfolio-hub-ea5c8.firebaseapp.com",
  projectId: "portfolio-hub-ea5c8",
  storageBucket: "portfolio-hub-ea5c8.firebasestorage.app",
  messagingSenderId: "392025143410",
  appId: "1:392025143410:web:09bbe073f902a60633eaeb",
  measurementId: "G-LMTYDYMZLK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);