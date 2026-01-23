import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAZEPi7RLe78yA7y0aZav5f9eW6THj4wIE",
  authDomain: "site-religieux.firebaseapp.com",
  projectId: "site-religieux",
  storageBucket: "site-religieux.firebasestorage.app",
  messagingSenderId: "566578457358",
  appId: "1:566578457358:web:b63a62959839eba75d055f"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
