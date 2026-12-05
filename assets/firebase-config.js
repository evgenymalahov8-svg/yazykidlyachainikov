/* Настройки Firebase для аккаунтов и синхронизации «Языков для чайников».
   Пока здесь null — сайт работает как раньше, без входа.
   Когда создадите проект в Firebase (инструкция: ACCOUNTS.md в корне репозитория),
   замените null на объект из консоли Firebase, например:

   window.LDC_FIREBASE = {
     apiKey: "AIza…",
     authDomain: "yazyki-dlya-chainikov.firebaseapp.com",
     projectId: "yazyki-dlya-chainikov",
     storageBucket: "yazyki-dlya-chainikov.firebasestorage.app",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abc123"
   };

   Эти значения не секретные: они видны любому сайту, который пользуется Firebase.
   Данные защищают правила доступа Firestore (файл firestore.rules). */
window.LDC_FIREBASE = null;
