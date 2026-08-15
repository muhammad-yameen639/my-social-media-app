

// Import the functions you need from the SDKs you need
//import { initializeApp } from "firebase/app";
import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
//import { getFirestore } from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBrWab9DwNIbmE_zNv2GtRi4vpkSoLkxk0",
  authDomain: "my-social-media-app-b8a9a.firebaseapp.com",
  projectId: "my-social-media-app-b8a9a",
  storageBucket: "my-social-media-app-b8a9a.firebasestorage.app",
  messagingSenderId: "171684957564",
  appId: "1:171684957564:web:0ce203066e79edcc7628f9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

