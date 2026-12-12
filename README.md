# خانه ون | سیستم منوی دیجیتال

سیستم کامل منوی دیجیتال رستوران **خانه ون** شامل سه وب‌اپلیکیشن متصل به Firebase:

| پنل | مسیر | توضیح |
|-----|------|-------|
| منوی مشتری | [`/customer/`](./customer/) | مشتری سفارش می‌دهد |
| پنل گارسون | [`/waiter/`](./waiter/) | گارسون سفارش‌ها را می‌بیند |
| پنل ادمین | [`/admin/`](./admin/) | مدیریت قیمت، افزودن و حذف آیتم‌ها |

## انتشار رایگان با GitHub Pages

1. به آدرس زیر بروید:  
   **Settings → Pages**
2. Source را روی **Deploy from a branch** قرار دهید.
3. Branch را `main` و پوشه را `/ (root)` انتخاب کنید.
4. پس از چند دقیقه لینک‌های زیر فعال می‌شوند:

- منوی مشتری: `https://nimamasoudii.github.io/khanehvan-restaurant/customer/`
- پنل گارسون: `https://nimamasoudii.github.io/khanehvan-restaurant/waiter/`
- پنل ادمین: `https://nimamasoudii.github.io/khanehvan-restaurant/admin/`

رمز ورود پنل ادمین (آزمایشی): `1234`

## تنظیم Firebase (ضروری)

در [Firebase Console](https://console.firebase.google.com) پروژه `khanehvan-1405-2b119` → **Realtime Database** → **Rules**:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

(برای استفاده واقعی بعداً قوانین را محدود کنید.)

## ساختار پروژه

```
khanehvan-restaurant/
├── admin/          # پنل مدیریت
├── customer/       # منوی مشتری
├── waiter/         # پنل گارسون
└── README.md
```

تمام اپ‌ها از یک پروژه Firebase مشترک استفاده می‌کنند و تغییرات منو و سفارش‌ها به‌صورت زنده همگام‌سازی می‌شوند.
