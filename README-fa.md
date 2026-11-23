# پنل مدیریت شخصی — نسخه ۶.۸

پنل فارسی/انگلیسی مدیریت امور شخصی با React، Node.js، PostgreSQL و PWA.

## نصب روی Ubuntu/Debian

مخزن پروژه را در GitHub قرار دهید و دستور زیر را با مقادیر واقعی اجرا کنید:

```bash
curl -fsSL https://raw.githubusercontent.com/USERNAME/REPOSITORY/main/install.sh | sudo bash -s -- https://github.com/USERNAME/REPOSITORY.git dashboard.example.com
```

برای نصب بدون دامنه، آرگومان دامنه را حذف کنید. نصب‌کننده فایل `.env` و کلیدهای اولیه را ایجاد می‌کند.

## ارتقا

۱. از PostgreSQL و فایل `.env` نسخه پشتیبان تهیه کنید.
۲. سورس جدید را جایگزین کنید.
۳. در پوشه پروژه اجرا کنید:

```bash
docker compose up -d --build app
```

## اجرای محلی

به Node.js 22 یا بالاتر نیاز است:

```bash
npm ci
npm run dev
```

## بررسی کد

```bash
npm test
npm run check
npm run build
```

اطلاعات محرمانه را در مخزن قرار ندهید. فایل `.env` و نسخه‌های پشتیبان پایگاه داده باید خارج از Git نگهداری شوند.
