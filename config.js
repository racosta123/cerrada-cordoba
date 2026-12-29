/* Config pública del cliente (NO lleva secretos del Worker ni de Shelly).
   VERSIÓN DE PRUEBA (proyecto Firebase cordoba-prueba). NO es producción. */
const CONFIG = {
  firebase: {
    apiKey: "AIzaSyCT_4bB6H3_nLftTrNPgZysqAcuNxEqcd0",       // restringida a la página de prueba
    authDomain: "cordoba-prueba.firebaseapp.com",
    projectId: "cordoba-prueba",
    storageBucket: "cordoba-prueba.firebasestorage.app",
    messagingSenderId: "334226821559",
    appId: "1:334226821559:web:8ed08c60338292802d1832",
  },
  workerUrl: "https://cordoba-proxy-prueba.acosta4770.workers.dev",
  appCheckSiteKey: "",  // App Check — pendiente
  vapidKey: "",         // FCM Web Push — pendiente
};
