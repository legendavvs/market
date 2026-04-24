const admin = require('firebase-admin');
const path  = require('path');
require('dotenv').config();

// Якщо є service account JSON — вкажіть шлях нижче.
// Або використовуйте змінні середовища GOOGLE_APPLICATION_CREDENTIALS.
let credential;

if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
  const serviceAccount = require(path.resolve(process.env.FIREBASE_SERVICE_ACCOUNT_PATH));
  credential = admin.credential.cert(serviceAccount);
} else if (process.env.FIREBASE_PROJECT_ID) {
  credential = admin.credential.cert({
    projectId:   process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey:  process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  });
} else {
  // Fallback — для локальної розробки без credentials
  console.warn('[Firebase Admin] No credentials found — using application default credentials');
  credential = admin.credential.applicationDefault();
}

if (!admin.apps.length) {
  admin.initializeApp({ credential });
}

const db = admin.firestore();
module.exports = { admin, db };
