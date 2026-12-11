import {initializeApp} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import {getStorage} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-storage.js";
export const app=initializeApp({apiKey:"AIzaSyDGAAdiHHNvpgLVx6ZeabTpxWtjqjam6Nw",authDomain:"jandeeportfolio.firebaseapp.com",projectId:"jandeeportfolio",storageBucket:"jandeeportfolio.firebasestorage.app",messagingSenderId:"1072414053003",appId:"1:1072414053003:web:a494ffd21d73e4ff9f3a8e"});
export const auth=getAuth(app),db=getFirestore(app),storage=getStorage(app);