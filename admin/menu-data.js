// منوی پیش‌فرض خانه ون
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
        { id: "b8", name: "صبحونه ایرانی", price: 470 },
        { id: "b9", name: "صبحونه انگلیسی", price: 640 }
      ]
    },
    {
      id: "drinks",
      name: "نوشیدنی",
      items: [
        { id: "d1", name: "دوغ", price: 80 },
        { id: "d2", name: "دلستر", price: 90 },
        { id: "d3", name: "نوشابه", price: 70 }
      ]
    },
    {
      id: "cafe",
      name: "کافه",
      items: [
        { id: "c1", name: "چای محلی", price: 70 },
        { id: "c2", name: "چای میوه‌ای", price: 100 },
        { id: "c3", name: "قهوه دمی", price: 150 },
        { id: "c4", name: "کیک روز", price: 190 }
      ]
    },
    {
      id: "burger",
      name: "برگر",
      items: [
        { id: "bg1", name: "همبرگر کلاسیک", price: 520 },
        { id: "bg2", name: "چیز برگر", price: 560 },
        { id: "bg3", name: "رویال برگر", price: 695 }
      ]
    },
    {
      id: "plate",
      name: "بشقاب",
      items: [
        { id: "p1", name: "لازانیا مخصوص", price: 890 },
        { id: "p2", name: "بشقاب مرغ ویژه", price: 720 },
        { id: "p3", name: "پاستا آلفردو", price: 690 }
      ]
    }
  ]
};

function loadMenu(callback) {
  if (!firebaseReady || !db) {
    callback(JSON.parse(JSON.stringify(defaultMenu)));
    return;
  }
  db.ref("menu").once("value")
    .then(snap => {
      const data = snap.val();
      if (data && data.categories) {
        callback(data);
      } else {
        const menu = JSON.parse(JSON.stringify(defaultMenu));
        db.ref("menu").set(menu);
        callback(menu);
      }
    })
    .catch(() => callback(JSON.parse(JSON.stringify(defaultMenu))));
}

function saveMenu(menu, callback) {
  if (!firebaseReady || !db) {
    if (callback) callback(false);
    return;
  }
  db.ref("menu").set(menu)
    .then(() => { if (callback) callback(true); })
    .catch(() => { if (callback) callback(false); });
}

function onMenuChange(callback) {
  if (!firebaseReady || !db) return;
  db.ref("menu").on("value", snap => {
    const data = snap.val();
    if (data && data.categories) callback(data);
  });
}

function sendOrder(order, callback) {
  if (!firebaseReady || !db) {
    if (callback) callback(false, "اتصال برقرار نیست");
    return;
  }
  order.createdAt = Date.now();
  order.status = "pending";
  db.ref("orders").push(order)
    .then(() => { if (callback) callback(true); })
    .catch(e => { if (callback) callback(false, e.message); });
}

function onOrders(callback) {
  if (!firebaseReady || !db) return;
  db.ref("orders").limitToLast(50).on("value", snap => {
    const data = snap.val() || {};
    const list = Object.keys(data).map(id => ({ id, ...data[id] }));
    list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    callback(list);
  });
}

function updateOrderStatus(id, status, callback) {
  if (!firebaseReady || !db) {
    if (callback) callback(false);
    return;
  }
  db.ref("orders/" + id).update({ status })
    .then(() => { if (callback) callback(true); })
    .catch(() => { if (callback) callback(false); });
}
