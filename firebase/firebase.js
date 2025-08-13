// firebase.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDf8Nlx6vhzr1Q3odnf5jZPCeA5oeF2Z6Q",
  authDomain: "foody-8ae67.firebaseapp.com",
  projectId: "foody-8ae67",
  storageBucket: "foody-8ae67.firebasestorage.app",
  messagingSenderId: "756940743086",
  appId: "1:756940743086:web:1b78012c9d5776c51c683f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
