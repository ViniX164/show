// js/firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyD7acOdx_jJoLRg407HcuCuM0hCH5uxDKg",
  authDomain: "tpvshow-9cfc3.firebaseapp.com",
  projectId: "tpvshow-9cfc3",
  storageBucket: "tpvshow-9cfc3.firebasestorage.app",
  messagingSenderId: "338570856786",
  appId: "1:338570856786:web:7ab138281df02b619e928b"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
