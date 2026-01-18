import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBteobqzI42CmGqE0sXYkINjBe3YTvscRE",
  authDomain: "assignmentproject-9ff29.firebaseapp.com",
  projectId: "assignmentproject-9ff29",
  storageBucket: "assignmentproject-9ff29.firebasestorage.app",
  messagingSenderId: "568930533476",
  appId: "1:568930533476:web:8869d54c75899d1cb19f71",
  measurementId: "G-72YG1X2SM4"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);