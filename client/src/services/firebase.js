import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// ⚠️ ЗАМІНІТЬ НА ВАШІ РЕАЛЬНІ ДАНІ З Firebase Console
// Project Settings → General → Your apps → Firebase SDK snippet
const firebaseConfig = {
  apiKey: "AIzaSyDSpWo2V6y4k8n0mL-9QafWxQ-P_tVr5Ss",
  authDomain: "internet-magazin-f7fdf.firebaseapp.com",
  projectId: "internet-magazin-f7fdf",
  storageBucket: "internet-magazin-f7fdf.firebasestorage.app",
  messagingSenderId: "314264574797",
  appId: "1:314264574797:web:9306a21338f3cb1fd5b504"
};

const app  = initializeApp(firebaseConfig);
export const db   = getFirestore(app);
export const auth = getAuth(app);
export default app;
