import { initializeApp, getApps } from 'firebase/app';
import { getStorage } from "firebase/storage";
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
    apiKey: "AIzaSyDseIxCB0AsT_Sq8Rg_Mh3gha3Gn4E7b5c",
    authDomain: "corsaricci-2c598.firebaseapp.com",
    databaseURL: "https://corsaricci-2c598-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "corsaricci-2c598",
    storageBucket: "corsaricci-2c598.appspot.com",
    messagingSenderId: "822726584026",
    appId: "1:822726584026:web:732ade476e9051addf67e3",
    measurementId: "G-GXZ2664KV3"
  };
// Initialize firebase app.
export const app = initializeApp(firebaseConfig);

// Initialize Cloud Storage and get a reference to the service
export const storage = getStorage(app);

export const realtimedatabase = getDatabase(app);
// Initialize firebase database and get the reference of firebase database object.