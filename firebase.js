import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getAuth,
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    collection,
    query,
    where,
    getDocs,
    increment,
    addDoc,
    orderBy,
    serverTimestamp,
    runTransaction
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const firebaseConfig = {

    apiKey:
        "AIzaSyC6R2-2bkt1Z4uR09v-V4kVguiPyPH3g9w",

    authDomain:
        "nestle-4a056.firebaseapp.com",

    projectId:
        "nestle-4a056",

    storageBucket:
        "nestle-4a056.firebasestorage.app",

    messagingSenderId:
        "355274075895",

    appId:
        "1:355274075895:web:8316b6fd386101c8236df2",

    measurementId:
        "G-EXFDLXKC4B"
};


const app =
    initializeApp(firebaseConfig);

const auth =
    getAuth(app);

const db =
    getFirestore(app);


export {

    app,
    auth,
    db,

    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,

    doc,
    getDoc,
    setDoc,
    updateDoc,
    collection,
    query,
    where,
    getDocs,
    increment,
    addDoc,
    orderBy,
    serverTimestamp,
    runTransaction

};