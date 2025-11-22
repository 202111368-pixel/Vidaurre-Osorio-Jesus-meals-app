// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAiB2IwiUl-GDBT8UJPDx56ugBp0QOjFDw",
  authDomain: "meals-app-3e177.firebaseapp.com",
  projectId: "meals-app-3e177",
  storageBucket: "meals-app-3e177.firebasestorage.app",
  messagingSenderId: "43561527246",
  appId: "1:43561527246:web:a208a78f3dfed6424eed9f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);