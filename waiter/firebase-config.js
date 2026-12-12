// تنظیمات مشترک Firebase - خانه ون
const firebaseConfig = {
  apiKey: "AIzaSyCdgiMnZd-9b5vh3BMdhBizP2YFssL5lXQ",
  authDomain: "khanehvan-1405-2b119.firebaseapp.com",
  databaseURL: "https://khanehvan-1405-2b119-default-rtdb.firebaseio.com",
  projectId: "khanehvan-1405-2b119",
  storageBucket: "khanehvan-1405-2b119.firebasestorage.app",
  messagingSenderId: "189469203194",
  appId: "1:189469203194:web:006634957f2c07e72ec743"
};

let db = null;
let firebaseReady = false;

function initFirebase() {
  try {
    if (typeof firebase === "undefined") {
      console.error("کتابخانه Firebase بارگذاری نشده");
      return false;
    }
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    db = firebase.database();
    firebaseReady = true;
    console.log("Firebase متصل شد");
    return true;
  } catch (e) {
    console.error("خطای Firebase:", e);
    firebaseReady = false;
    return false;
  }
}
