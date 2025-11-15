
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// IMPORTANT: Replace this with your own Firebase project's configuration
// You can get this from the Firebase Console: Project Settings > General > Your apps > Firebase SDK snippet > Config
const firebaseConfig = {
  apiKey: "AIzaSyDl5S1VQGYtXQYTG0Z8rRVjtyl6-m0IXig",
  authDomain: "ai-image-studio-32da7.firebaseapp.com",
  projectId: "ai-image-studio-32da7",
  storageBucket: "ai-image-studio-32da7.firebasestorage.app",
  messagingSenderId: "264079343460",
  appId: "1:264079343460:web:533501f56ab93642c68471",
  measurementId: "G-1T3HVR1C93"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the auth service
export const auth = getAuth(app);
