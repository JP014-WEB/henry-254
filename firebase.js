// firebase.js - Shared by ALL pages. Config lives HERE ONLY.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, onSnapshot, doc, getDoc, addDoc, setDoc, updateDoc, deleteDoc, query, orderBy, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

// PASTE YOUR CONFIG HERE - SAME AS IN admin.html
const firebaseConfig = {
  apiKey: "AIzaSyDG5q_XEtNw0Mw7LErW1ZDaUXBnyYcMqMY",
  authDomain: "dddr-11e55.firebaseapp.com",
  projectId: "dddr-11e55",
  storageBucket: "dddr-11e55.firebasestorage.app",
  messagingSenderId: "308514766155",
  appId: "1:308514766155:web:aa7abe4e3bc26e633a3cce",
  measurementId: "G-JN5N5G0WGC"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
export { collection, onSnapshot, doc, getDoc, addDoc, setDoc, updateDoc, deleteDoc, query, orderBy, where };
export function money(n){ return "KSh " + Number(n||0).toLocaleString(); }