import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCNsNzy_XJDXms0nhtSVHJzrLwWnYd1xnc",
  authDomain: "club-manager-8e28e.firebaseapp.com",
  projectId: "club-manager-8e28e",
  storageBucket: "club-manager-8e28e.firebasestorage.app",
  messagingSenderId: "442120888718",
  appId: "1:442120888718:web:ec9ee17ced6e47dbb044df",
};

const app = initializeApp(firebaseConfig);

// Firestore
import { getStorage } from "firebase/storage";

export const db = getFirestore(app);

export const storage = getStorage(app);