import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // ✅ ADD THIS

const firebaseConfig = {
  apiKey: "AIzaSyA6NyppqRkPvkdcKYytoqf4ETh8fmgIwTeC",
  authDomain: "travel-buddy-ad341.firebaseapp.com",
  projectId: "travel-buddy-ad341",
  storageBucket: "travel-buddy-ad341.firebasestorage.app",
  messagingSenderId: "900967472172",
  appId: "1:900967472172:web:28de21ffa65a2a17ac8589"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app); // ✅ ADD THIS

export default app;