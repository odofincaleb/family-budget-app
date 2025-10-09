// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAuTBtXv5wmGWEwhgg2zGXgZuCktdcH46k",
  authDomain: "familybudget-569e6.firebaseapp.com",
  projectId: "familybudget-569e6",
  storageBucket: "familybudget-569e6.firebasestorage.app",
  messagingSenderId: "770988052159",
  appId: "1:770988052159:web:3d7b560f324f78038f800a",
  measurementId: "G-F2ZD42G94B"
};

// Initialize Firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, setPersistence, browserLocalPersistence } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { getFirestore, doc, setDoc, getDoc, collection, addDoc, updateDoc, deleteDoc, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Enable Firebase Auth persistence
setPersistence(auth, browserLocalPersistence);

// Export Firebase services
window.firebase = {
  auth,
  db,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  getDocs
};

// Signal that Firebase is ready
window.firebaseReady = true;
console.log('Firebase initialized successfully');
