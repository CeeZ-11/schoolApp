import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDU0YlLxJWU-oMjHD1bcVn_kWyKhBQ8vBQ",
  authDomain: "wedsnap-7.firebaseapp.com",
  projectId: "wedsnap-7",
  storageBucket: "wedsnap-7.firebasestorage.app",
  messagingSenderId: "790521488690",
  appId: "1:790521488690:web:d48dd545a52df62e30632b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);