import { initializeApp, getApp, getApps } from "firebase/app";

import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from "firebase/auth";

import { getFirestore } from "firebase/firestore";

import AsyncStorage from "@react-native-async-storage/async-storage";

// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyApt3WLas8BtKDKxfkv9X5lXkvE5XpLK3M",
  authDomain: "fittrack-10f9f.firebaseapp.com",
  projectId: "fittrack-10f9f",
  storageBucket: "fittrack-10f9f.firebasestorage.app",
  messagingSenderId: "947829567446",
  appId: "1:947829567446:web:3146b4911eeee6d2b4be77",
};

// Initialize Firebase

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error.code === "auth/already-initialized") {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

const db = getFirestore(app);

export { auth, db };
