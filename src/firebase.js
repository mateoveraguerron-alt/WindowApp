import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup ,createUserWithEmailAndPassword, sendEmailVerification,signInWithEmailAndPassword } from "firebase/auth";

import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

import Swal from "sweetalert2";

const firebaseConfig = {
  apiKey: "AIzaSyB7y1StQRhUH9DKRzblo2RxCHWS9Az4j3M",
  authDomain: "aplicacion-pc.firebaseapp.com",
  projectId: "aplicacion-pc",
  storageBucket: "aplicacion-pc.firebasestorage.app",
  messagingSenderId: "628599064078",
  appId: "1:628599064078:web:d6489b9294eebbf2909e5f",
  measurementId: "G-DVJX8PQM6V"
};


// Inicializa Firebase
const app = initializeApp(firebaseConfig);


// Inicializa Firestore
const db = getFirestore(app);

// Inicializa auth y proveedor
const auth = getAuth();
const provider = new GoogleAuthProvider();

// Función para iniciar sesión con Google
const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    
    

    

    // Alerta
    Swal.fire({
      title: `¡Bienvenido ${user.displayName}!`,
      text: `Has iniciado sesión con ${user.email}`,
      icon: 'success',
      confirmButtonText: 'Ok'
    });

    // Guardar login en Firestore
    await addDoc(collection(db, "logins"), {
      uid: user.uid || "uid_no_disponible",
      name: user.displayName || "Sin nombre",
      email: user.email || "email_no_disponible",
      timestamp: serverTimestamp(),
    });

  } catch (error) {
    Swal.fire({
      title: "Error",
      text: "No se pudo iniciar sesión con Google",
      icon: "error"
    });
    console.error("Error al iniciar sesión:", error);
  }
};

const registerWithEmail = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await sendEmailVerification(user);
    console.log("Correo de verificación enviado a:", user.email);
   Swal.fire({
      title: 'Registro exitoso',
      text: 'Se ha enviado un correo de verificación. Por favor, verifica tu correo antes de iniciar sesión.',
      icon: 'success',
      confirmButtonText: 'Ok'
   })

  } catch (error) {
    console.error("Error al registrar:", error.message);
    Swal.fire({
      title:"error",
      icon:"error",
      text: error.message
    })
  }
};

const loginWithEmail = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    if (user.emailVerified) {
      console.log("Bienvenido:", user.email);
      alert(`¡Bienvenido ${user.email}!`);
    } else {
      alert("Debes verificar tu correo antes de iniciar sesión.");
    }

  } catch (error) {
    console.error("consola Error de login", error.message);
    Swal.fire({
      title:"error",
      icon:"error",
      text: error.message
    })
  }
};



export { auth, signInWithGoogle, registerWithEmail, loginWithEmail };
