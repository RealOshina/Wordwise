import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDGUtiK7kK2sZQTe5-RJ08yi7rOe1aez2M",
  authDomain: "wordwise-5fe31.firebaseapp.com",
  projectId: "wordwise-5fe31",
  storageBucket: "wordwise-5fe31.firebasestorage.app",
  messagingSenderId: "806809092253",
  appId: "1:806809092253:web:76daba91b93e1ab1951474"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getFirestore(app);