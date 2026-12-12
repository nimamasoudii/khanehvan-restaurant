// ============================================================
//  تنظیمات Firebase برای پروژه خانه ون
//  این فایل باید در هر سه اپ (ادمین، مشتری، گارسون) یکسان باشد
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyCdgiMnZd-9b5vh3BMdhBizP2YFssL5lXQ",
  authDomain: "khanehvan-1405-2b119.firebaseapp.com",
  databaseURL: "https://khanehvan-1405-2b119-default-rtdb.firebaseio.com",
  projectId: "khanehvan-1405-2b119",
  storageBucket: "khanehvan-1405-2b119.firebasestorage.app",
  messagingSenderId: "189469203194",
  appId: "1:189469203194:web:522c1e4302c8c09e2ec743",
  measurementId: "G-DM8FVWP002"
};

/**
 * بررسی می‌کند که آیا تنظیمات Firebase واقعی است یا نه.
 * اگر apiKey یا databaseURL خالی/ناقص باشد، false برمی‌گرداند.
 */
function isFirebaseConfigured() {
  return !!(
    firebaseConfig &&
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey.length > 10 &&
    firebaseConfig.databaseURL &&
    firebaseConfig.databaseURL.includes('firebaseio.com') &&
    firebaseConfig.projectId
  );
}
