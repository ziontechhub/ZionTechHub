// Loaded on demand so public pages don't carry the database code.
import { initializeApp } from "firebase/app";
import * as fs from "firebase/firestore/lite";
import { firebaseConfig } from "../../lib/Config/firebaseConfig";
const db = fs.getFirestore(initializeApp(firebaseConfig));
export { db, fs };
