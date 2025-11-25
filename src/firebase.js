//Iniciar Firebase
import { initializeApp } from "firebase/app";
//base de datos
import { getFirestore } from "firebase/firestore";
//autenticacion
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC0Y6BYW2qp_fJ8jNv4tOGuX9hgsJ38xic",
  authDomain: "revistados-388e8.firebaseapp.com",
  projectId: "revistados-388e8",
  storageBucket: "revistados-388e8.firebasestorage.app",
  messagingSenderId: "225506906140",
  appId: "1:225506906140:web:295c53322df94399f40fd9"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

//exportaciones
export default app;
export { db, getAuth };