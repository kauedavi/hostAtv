import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDTsNkTvT3zj2hEb0xaJO3lt6Fzg-zGUkY",
  authDomain: "host-27fc1.firebaseapp.com",
  projectId: "host-27fc1",
  storageBucket: "host-27fc1.firebasestorage.app",
  messagingSenderId: "770480424642",
  appId: "1:770480424642:web:8eecc48e0adc33583d5d5b",
  measurementId: "G-FZ7QC09XZ6"
};


// Inicializa o Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
