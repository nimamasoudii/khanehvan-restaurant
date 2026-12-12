// ============================================================
//  داده‌های پیش‌فرض منوی خانه ون + لایه ذخیره‌سازی ابری/محلی
// ============================================================

const defaultMenu = {
  categories: [
    {
      id: "breakfast",
      name: "صبحانه",
      items: [
        { id: "b1", name: "نیمرو ساده", price: 190 },
        { id: "b2", name: "نیمرو عسلی", price: 190 },
        { id: "b3", name: "املت ربی", price: 250 },
        { id: "b4", name: "املت گوجه", price: 280 },
        { id: "b5", name: "شاپوری", price: 340 },
        { id: "b6", name: "پنیر برشته", price: 320 },
        { id: "b7", name: "سوسیس تخم مرغ", price: 330 },
        { id: "b8", name: "سوسیس تخم مرغ ربی", price: 360 },
        { id: "b9", name: "املت اسفناج", price: 260 },
        { id: "b10", name: "لوبیا کباب", price: 490 },
        { id: "b11", name: "املت برگر", price: 390 },
        { id: "b12", name: "صبحونه ایرانی", price: 470 },
        { id: "b13", name: "صبحونه انگلیسی", price: 640 },
        { id: "b14", name: "املت ایتالیایی", price: 430 },
        { id: "b15", name: "املت مراکشی", price: 370 },
        { id: "b16", name: "تست فرانسوی", price: 460 }
      ]
    },
    {
      id: "drinks",
      name: "نوشیدنی",
      items: [
        { id: "d1", name: "دوغ", price: null },
        { id: "d2", name: "دلستر", price: null },
        { id: "d3", name: "نوشابه", price: null }
      ]
    },
    {
      id: "cafe",
      name: "کافه",
      items: [
        { id: "c1", name: "چای محلی", price: 70 },
        { id: "c2", name: "چای میوه ای", price: 100 },
        { id: "c3", name: "قهوه دمی", price: 150 },
        { id: "c4", name: "کیک روز", price: 190 }
      ]
    },
    {
      id: "appetizer",
      name: "پیش غذا",
      items: [
        { id: "a1", name: "سوپ روز", price: 250 },
        { id: "a2", name: "سالاد سزار", price: 620 },
        { id: "a3", name: "سیب زمینی چیپسی", price: 285 },
        { id: "a4", name: "سیب زمینی سرخ شده", price: 285 },
        { id: "a5", name: "سیب زمینی تنوری", price: 250 }
      ]
    },
    {
      id: "burger",
      name: "برگر",
      items: [
        { id: "bg1", name: "همبرگر کلاسیک", price: 520 },
        { id: "bg2", name: "چیز برگر", price: 560 },
        { id: "bg3", name: "رویال برگر", price: 695 },
        { id: "bg4", name: "کارامل برگر", price: 675 },
        { id: "bg5", name: "هالوپینو برگر", price: 620 }
      ]
    },
    {
      id: "plate",
      name: "بشقاب",
      items: [
        { id: "p1", name: "لازانیا مخصوص خانه ون", price: 890 },
        { id: "p2", name: "بشقاب مرغ ویژه خانه ون", price: 720 },
        { id: "p3", name: "بشقاب هات داگ", price: 650 },
        { id: "p4", name: "پاستا چیکن آلفردو", price: 690 }
      ]
    }
  ],
  updatedAt: null
};

// ---------- لایه ذخیره‌سازی ----------

let db = null;
let firebaseReady = false;

function initFirebase() {
  if (typeof firebase === 'undefined' || typeof isFirebaseConfigured !== 'function' || !isFirebaseConfigured()) {
    console.log('[KHANEH VAN] Firebase پیکربندی نشده — از localStorage استفاده می‌شود');
    return false;
  }
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    db = firebase.database();
    firebaseReady = true;
    console.log('[KHANEH VAN] Firebase با موفقیت متصل شد');
    return true;
  } catch (e) {
    console.error('[KHANEH VAN] خطای اتصال Firebase:', e);
    firebaseReady = false;
    return false;
  }
}

/** بارگذاری منو — اول Firebase، در صورت خطا localStorage */
function loadMenu() {
  return new Promise((resolve) => {
    if (firebaseReady && db) {
      db.ref('menu').once('value')
        .then(snapshot => {
          const data = snapshot.val();
          if (data && data.categories) {
            localStorage.setItem('khanehvan_menu', JSON.stringify(data));
            resolve(data);
          } else {
            const fresh = JSON.parse(JSON.stringify(defaultMenu));
            fresh.updatedAt = Date.now();
            db.ref('menu').set(fresh).then(() => {
              localStorage.setItem('khanehvan_menu', JSON.stringify(fresh));
              resolve(fresh);
            }).catch(() => resolve(fresh));
          }
        })
        .catch(err => {
          console.warn('خواندن از Firebase ناموفق، سراغ localStorage', err);
          resolve(loadFromLocal());
        });
    } else {
      resolve(loadFromLocal());
    }
  });
}

function loadFromLocal() {
  const stored = localStorage.getItem('khanehvan_menu');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {}
  }
  return JSON.parse(JSON.stringify(defaultMenu));
}

/** ذخیره منو — هم ابر هم محلی */
function saveMenu(menu) {
  menu.updatedAt = Date.now();
  localStorage.setItem('khanehvan_menu', JSON.stringify(menu));

  if (firebaseReady && db) {
    return db.ref('menu').set(menu)
      .then(() => {
        console.log('[KHANEH VAN] منو در Firebase ذخیره شد');
        return true;
      })
      .catch(err => {
        console.error('خطا در ذخیره Firebase:', err);
        return false;
      });
  }
  return Promise.resolve(true);
}

/** گوش دادن زنده به تغییرات قیمت (برای صفحه مشتری) */
function listenMenuChanges(callback) {
  if (firebaseReady && db) {
    db.ref('menu').on('value', snapshot => {
      const data = snapshot.val();
      if (data && data.categories) {
        localStorage.setItem('khanehvan_menu', JSON.stringify(data));
        callback(data);
      }
    });
  }
}
