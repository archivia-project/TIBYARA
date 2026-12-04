import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD-xVU24axE4ApJc3B0lR97sCNHJnn7Aqc",
  authDomain: "tibyara-eb61b.firebaseapp.com",
  projectId: "tibyara-eb61b",
  storageBucket: "tibyara-eb61b.firebasestorage.app",
  messagingSenderId: "611903458330",
  appId: "1:611903458330:web:d41647135704e108e8d5a3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };
