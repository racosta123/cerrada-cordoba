importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
// Estos valores son públicos (mismos del config.js).
firebase.initializeApp({
  apiKey: "AIzaSyCT_4bB6H3_nLftTrNPgZysqAcuNxEqcd0",
  authDomain: "cordoba-prueba.firebaseapp.com",
  projectId: "cordoba-prueba",
  messagingSenderId: "334226821559",
  appId: "1:334226821559:web:8ed08c60338292802d1832",
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage(p => {
  self.registration.showNotification(p.notification?.title || 'Cerrada Córdoba', {
    body: p.notification?.body || '', icon: 'icons/icon-192.png',
  });
});
