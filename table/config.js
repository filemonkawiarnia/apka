// USTAWIENIA POŁĄCZENIA Z BAZĄ — to jedyny plik, który edytujesz.
// Dopóki firebase = null, aplikacja działa w trybie DEMO (dane tylko na tym urządzeniu).
window.FILEMON_CONFIG = {
  // Wklej tu obiekt z konsoli Firebase (Ustawienia projektu → Twoje aplikacje → Web):
  // firebase: {
  //   apiKey: "...",
  //   authDomain: "...firebaseapp.com",
  //   projectId: "...",
  //   appId: "..."
  // },
  firebase: {
    apiKey: "AIzaSyBOGm3N-8zPtjvVv7hx1F-jqFpBU-dD7RY",
    authDomain: "rezerwacja-af82e.firebaseapp.com",
    projectId: "rezerwacja-af82e",
    appId: "1:316318620114:web:453d19957ab0af4f8b100b"
  },

  // E-mail konta obsługi utworzonego w Firebase Authentication.
  // Hasłem tego konta jest PIN (minimum 6 cyfr), który wpisuje się w aplikacji.
  loginEmail: "grzegorzwisniewski95@gmail.com"
};
