// ======================================
// FIREBASE IMPORTS
// ======================================

import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {

  getAuth

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {

  getFirestore

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ======================================
// FIREBASE CONFIG
// ======================================

// PASTE YOUR FIREBASE CONFIG HERE

const firebaseConfig = {
  apiKey: "AIzaSyDwQwias2K3vsJkXUvJIXPh9tncEfOIie0",
  authDomain: "sevasathi-b8950.firebaseapp.com",
  projectId: "sevasathi-b8950",
  storageBucket: "sevasathi-b8950.firebasestorage.app",
  messagingSenderId: "767136560840",
  appId: "1:767136560840:web:db39bc29783d9eef5bd7fd"
};

// ======================================
// INITIALIZE FIREBASE
// ======================================

const app =
initializeApp(firebaseConfig);

// ======================================
// SERVICES
// ======================================

const auth =
getAuth(app);

const db =
getFirestore(app);

// ======================================
// EXPORTS
// ======================================

export {

  auth,
  db

};