<div align="center">
  <img src="./public/icon.svg" width="84" alt="Personal Dashboard logo" />
  <h1>Personal Dashboard | پنل مدیریت شخصی</h1>
  <p>One workspace for your personal finances, tasks, learning and servers.</p>
  <p dir="rtl">یک فضای کاری یکپارچه برای مدیریت مالی، کارها، آموزش و سرورها</p>
  <p>
    <img src="https://img.shields.io/badge/version-6.8.0-0f766e" alt="Version 6.8.0" />
    <img src="https://img.shields.io/badge/React-19-149eca" alt="React 19" />
    <img src="https://img.shields.io/badge/Node.js-22%2B-339933" alt="Node.js 22+" />
    <img src="https://img.shields.io/badge/PostgreSQL-17-4169e1" alt="PostgreSQL 17" />
    <img src="https://img.shields.io/badge/Docker-Compose-2496ed" alt="Docker Compose" />
    <img src="https://img.shields.io/badge/PWA-Installable-6554c0" alt="Installable PWA" />
  </p>
  <p><a href="#english">English</a> · <a href="#persian">فارسی</a> · <a href="#preview">Preview / پیش‌نمایش</a></p>
</div>

---

<a name="preview"></a>

## Dashboard preview | پیش‌نمایش داشبورد

> Illustrative layout based on the dashboard widgets in the source code, not a screenshot or a live demo. / نمای شماتیک بر اساس ویجت‌های واقعی کد پروژه؛ تصویر ثبت‌شده از برنامه یا دموی زنده نیست.

| Navigation / منو | Dashboard workspace / فضای داشبورد |
| :--- | :--- |
| 🏠 Overview / نمای کلی | **Financial overview / نمای مالی** · Currency rates / نرخ ارز |
| 💳 Finance / مالی | Bank accounts / حساب‌های بانکی · Quick actions / اقدام‌های سریع |
| 🧾 Invoices / فاکتورها | Income · Expenses · Net / درآمد · هزینه · تراز |
| ✅ Tasks / وظایف | Monthly charts / نمودارهای ماهانه · Budget health / سلامت بودجه |
| 📅 Calendar / تقویم | Goals / اهداف · Financial due dates / سررسیدها |
| 📚 Learning / آموزش | Mini calendar / تقویم فشرده · Upcoming tasks / کارهای پیش‌رو |
| 🖥️ Servers / سرورها | Server status / وضعیت سرورها |
| ⚙️ Settings / تنظیمات | Theme · Language · Currency / ظاهر · زبان · واحد پول |

<sub>Widget visibility and supported ordering can be customized. / امکان تنظیم نمایش و ترتیب ویجت‌های قابل جابه‌جایی وجود دارد.</sub>

---

<a name="english"></a>

# English

## About

Personal Dashboard (v6.8.0) is a self-hosted, bilingual personal management web application built with React, Express and PostgreSQL. It brings everyday financial management, task planning, learning resources and server monitoring together in a customizable workspace. The application supports Persian (RTL) and English (LTR), light and dark themes, and installation as a Progressive Web App (PWA) on compatible browsers.

## Features

| Module | Capabilities |
| --- | --- |
| Dashboard | Financial summary, bank accounts, quick actions, charts, budgets, alerts, calendar, tasks and server widgets; configurable visibility and ordering. |
| Personal finance | Income and expenses, bank accounts and transfers, installments, savings, assets, contacts, debts, receivables, checks, budgets and financial reports. |
| Shared expenses | Expense groups, members, allocation of expenses and recorded settlements. |
| Invoices | Create, edit, manage and print standalone sales invoices; line items, discounts, tax, payment and outstanding amounts. |
| Exchange rates | Fiat currencies, gold and cryptocurrencies; configurable currency order, supported rate providers and manual rates. |
| Tasks and calendar | Daily tasks, due dates, priorities and a Jalali (Persian) calendar. |
| Learning | Classes, chapters, topics and resource links. |
| Server monitoring | Registered servers and agent-based CPU, RAM and disk metrics when configured. |
| Accounts and security | Administrator setup, account management, isolated user workspaces, server-managed sessions and encrypted integration keys. |
| Personalization | Persian/English, light/dark theme, display currency and dashboard preferences. |
| Operations | Docker deployment, PostgreSQL backups, health endpoint and optional GitHub Actions-based update integration (requires separate setup). |

Financial amounts are stored in Toman. Display conversion to other supported currencies does not change the underlying ledger and requires valid exchange rates where applicable.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19.1.1, Vite 6.4.6, Lucide React |
| Backend | Node.js 22+, Express 4.22.3 |
| Database | PostgreSQL 17 (Docker), pg 8.23.1 |
| Deployment | Docker Compose, optional Caddy 2 reverse proxy |
| Web app | PWA manifest and service worker |
| Testing | Node.js built-in test runner |

## Architecture

```mermaid
flowchart LR
    U[Browser / PWA] --> P[Existing reverse proxy or SSH tunnel]
    P --> A[React UI + Express API :4173]
    A --> D[(PostgreSQL :5432 - internal)]
    A -. Optional .-> M[Monitoring agent]
    A -. Optional .-> R[Rate providers]
```

The default application port is bound to `127.0.0.1:4173` on the host. PostgreSQL is not published as a host port in Compose.

## Installation — Ubuntu / Debian

Prerequisites: sudo access, network connectivity, available local port 4173 and Docker with the Compose plugin (the installer can install Docker if needed).

Review the installer before running it with elevated privileges:

```bash
git clone https://github.com/Hosseinmehrfard/Personal-Dashboard.git
cd Personal-Dashboard
less install.sh
sudo bash install.sh https://github.com/Hosseinmehrfard/Personal-Dashboard.git
```

On a fresh installation without a domain argument, the installer creates `/opt/markaz` by default, generates the `.env` secrets and starts the app and database. It displays the initial setup code for creating the first administrator. Keep that code private.

Open the dashboard on the server at `http://127.0.0.1:4173`, or from another machine through an SSH tunnel:

```bash
ssh -L 4173:127.0.0.1:4173 USER@SERVER_IP
```

Then open `http://127.0.0.1:4173` on your machine.

### Deploy alongside existing services

If ports 80 and 443 are already in use, do not enable the bundled Caddy HTTPS profile. Keep the application on loopback and configure the existing reverse proxy to forward a dedicated subdomain to `http://127.0.0.1:4173`. Configure TLS and DNS on that existing proxy; set `PUBLIC_ORIGIN=https://dashboard.example.com` in the application's `.env` to match the real external origin and recreate the app. Preserve the Host and appropriate forwarded headers.

```bash
sudo ss -ltnp | grep ':4173 ' || true
cd /opt/markaz
# After editing .env securely:
sudo docker compose up -d --build app
sudo docker compose ps
```

If 4173 is occupied, choose a free loopback host port in `compose.yaml` (leave the container port at 4173) and update the proxy upstream. The installer's printed URL and SSH example assume the original mapping. On existing installs, a previously configured real `DOMAIN` may cause `install.sh` to enable Caddy even without a domain argument; inspect `.env` and use the explicit Compose command when necessary.

The bundled Caddy option is intended only for hosts where it can bind ports 80 and 443, with a correctly configured domain. See [compose.yaml](./compose.yaml) and [install.sh](./install.sh).

## Local development

Node.js 22+ and npm are required. A running backend and PostgreSQL instance are necessary for the complete application.

```bash
npm ci
npm run dev
```

Vite listens on `http://127.0.0.1:5173` and proxies `/api` and `/health` to port 4173. Start the Docker backend using the installer or configure a local database and export the required backend environment variables before using `npm start`.

```bash
npm test
npm run check
npm run build
npm run secrets:scan
```

## Configuration

| Variable | Purpose |
| --- | --- |
| `POSTGRES_PASSWORD` | Database password in Compose. |
| `DATABASE_URL` | PostgreSQL connection string; assembled by Compose. |
| `SETUP_TOKEN` | Initial administrator setup token. |
| `SESSION_SECRET` | Session secret (at least 32 characters). |
| `DATA_ENCRYPTION_KEY` | Data encryption key (64 hexadecimal characters). |
| `PUBLIC_ORIGIN` | Exact public HTTPS origin, when configured. |
| `DOMAIN` | Domain for bundled Caddy; Compose also expects it to be set. |
| `ALLOWED_AGENT_HOSTS` | Optional allowed monitoring agent hosts. |

The installer generates the main secrets automatically. Never commit `.env`, private keys or database dumps. Keep the encryption key and database backup together in secure, access-controlled storage; losing the key may prevent recovery of encrypted values.

## Backup and update

Back up the database and separately store a protected copy of `.env` before updating. From the installation directory:

```bash
sudo bash backup-db.sh
sudo git pull --ff-only
sudo docker compose up -d --build app
sudo docker compose ps
```

The backup script writes timestamped PostgreSQL custom-format dumps to `backups/`. Database data persists in the Compose `pg_data` volume. Avoid `docker compose down -v` unless you intend to delete volumes and understand the consequences. Verify backup restoration separately.

## Project structure

```text
Personal-Dashboard/
├── src/                    # React pages, dashboard widgets and styles
│   ├── DashboardHome.jsx   # Customizable dashboard
│   ├── ExtraPages.jsx      # Calendar and additional pages
│   ├── FinanceExtras.jsx   # Extended finance modules
│   ├── Invoices.jsx        # Invoice management
│   ├── i18n.js             # Localization
│   └── uiPreferences.js    # Language, theme and currency preferences
├── server/                 # API, database, security and business logic
├── agent/                  # Server monitoring agent
├── public/                 # PWA manifest, icons and service worker
├── scripts/                # Deployment and secret-scanning utilities
├── tests/                  # Automated tests
├── compose.yaml            # Application, PostgreSQL and optional Caddy
├── Dockerfile              # Multi-stage production image
├── install.sh              # Ubuntu/Debian installer
├── backup-db.sh            # Database backup
└── README-fa.md            # Existing Persian installation guide
```

## Contributing and license

Suggestions and bug reports can be submitted through [GitHub Issues](https://github.com/Hosseinmehrfard/Personal-Dashboard/issues). For a contribution, use a fork and a pull request, and run the test and build commands before submission. No `LICENSE` file was present in the inspected repository; do not assume an open-source license solely because the repository is public.

Maintainer account: [Hosseinmehrfard](https://github.com/Hosseinmehrfard).

---

<a name="persian"></a>

<div dir="rtl" align="right">

<h1>فارسی</h1>
<h2>معرفی پروژه</h2>
<p>پنل مدیریت شخصی (نسخه ۶.۸.۰) یک برنامه تحت وب، دوزبانه و قابل میزبانی روی سرور شخصی است که با React، Express و PostgreSQL توسعه یافته است. این سامانه مدیریت امور مالی، برنامه‌ریزی وظایف، منابع آموزشی و پایش سرورها را در یک محیط کاری قابل شخصی‌سازی گرد هم می‌آورد. رابط فارسی راست‌به‌چپ و انگلیسی چپ‌به‌راست، حالت روشن و تاریک و قابلیت نصب به‌صورت وب‌اپ پیش‌رونده (PWA) از ویژگی‌های آن هستند.</p>

<h2>امکانات پروژه</h2>
<table dir="rtl">
<tr><th>بخش</th><th>امکانات</th></tr>
<tr><td>داشبورد</td><td>خلاصه مالی، حساب‌های بانکی، اقدام سریع، نمودارها، بودجه، هشدارها، تقویم، وظایف و وضعیت سرورها؛ تنظیم نمایش و ترتیب ویجت‌های قابل جابه‌جایی.</td></tr>
<tr><td>مدیریت مالی</td><td>درآمد و هزینه، حساب‌های بانکی، انتقال، اقساط، پس‌انداز، دارایی، طرف‌حساب، بدهی، طلب، چک، بودجه و گزارش مالی.</td></tr>
<tr><td>هزینه مشترک</td><td>گروه‌های هم‌خرج، اعضا، تقسیم هزینه و ثبت تسویه.</td></tr>
<tr><td>صدور فاکتور</td><td>ایجاد، ویرایش، مدیریت و چاپ فاکتور مستقل فروش؛ اقلام، تخفیف، مالیات، مبلغ پرداختی و مانده.</td></tr>
<tr><td>ارز و دارایی</td><td>ارز، طلا و رمزارز، اولویت نمایش، منابع نرخ قابل تنظیم و نرخ دستی.</td></tr>
<tr><td>وظایف و تقویم</td><td>کارهای روزانه، اولویت، سررسید و تقویم شمسی.</td></tr>
<tr><td>آموزش</td><td>کلاس، فصل، مباحث و پیوند منابع آموزشی.</td></tr>
<tr><td>سرورها</td><td>ثبت سرور و پایش پردازنده، حافظه و دیسک پس از تنظیم عامل پایش.</td></tr>
<tr><td>کاربران و امنیت</td><td>راه‌اندازی مدیر، مدیریت حساب‌ها، فضای کاری مستقل کاربران، نشست سمت سرور و رمزگذاری کلیدهای اتصال.</td></tr>
<tr><td>شخصی‌سازی</td><td>زبان فارسی و انگلیسی، تم روشن و تاریک، واحد پول و تنظیمات داشبورد.</td></tr>
<tr><td>استقرار و نگهداری</td><td>Docker، پشتیبان PostgreSQL، مسیر سلامت و امکان اتصال اختیاری به GitHub Actions برای به‌روزرسانی پس از راه‌اندازی جداگانه.</td></tr>
</table>
<p>مبالغ مالی در پایگاه داده بر حسب تومان نگهداری می‌شوند. تغییر واحد نمایشی، داده اصلی حسابداری را تغییر نمی‌دهد و برای ارزهای وابسته به نرخ، وجود نرخ معتبر ضروری است.</p>

<h2>فناوری‌های استفاده‌شده</h2>
<table dir="rtl">
<tr><th>لایه</th><th>فناوری</th></tr>
<tr><td>رابط کاربری</td><td>React 19.1.1، Vite 6.4.6، Lucide React</td></tr>
<tr><td>بک‌اند</td><td>Node.js 22+، Express 4.22.3</td></tr>
<tr><td>پایگاه داده</td><td>PostgreSQL 17، pg 8.23.1</td></tr>
<tr><td>استقرار</td><td>Docker Compose و Caddy 2 اختیاری</td></tr>
<tr><td>وب‌اپ</td><td>PWA، Manifest و Service Worker</td></tr>
<tr><td>آزمون</td><td>ابزار آزمون داخلی Node.js</td></tr>
</table>

<h2>نصب روی سرور Ubuntu یا Debian</h2>
<p>پیش‌نیازها: دسترسی sudo، اتصال شبکه و آزاد بودن پورت محلی ۴۱۷۳. نصب‌کننده در صورت نیاز Docker و افزونه Compose را نصب می‌کند. ابتدا اسکریپت نصب را بررسی کنید و سپس آن را اجرا کنید.</p>
</div>

```bash
git clone https://github.com/Hosseinmehrfard/Personal-Dashboard.git
cd Personal-Dashboard
less install.sh
sudo bash install.sh https://github.com/Hosseinmehrfard/Personal-Dashboard.git
```

<div dir="rtl" align="right">
<p>در نصب تازه بدون دامنه، مسیر پیش‌فرض نصب <code>/opt/markaz</code> است. نصب‌کننده فایل <code>.env</code> و کلیدهای اولیه را تولید می‌کند. با کد راه‌اندازی نمایش‌داده‌شده، اولین حساب مدیر را ایجاد کنید و کد را محرمانه نگه دارید.</p>
<p>نشانی محلی برنامه <code>http://127.0.0.1:4173</code> است. برای دسترسی از رایانه دیگر، از تونل SSH استفاده کنید:</p>
</div>

```bash
ssh -L 4173:127.0.0.1:4173 USER@SERVER_IP
```

<div dir="rtl" align="right">
<p>سپس نشانی محلی بالا را در مرورگر رایانه خود باز کنید.</p>
<h3>استقرار کنار سرویس‌های موجود</h3>
<p>اگر پورت‌های ۸۰ و ۴۴۳ اشغال هستند، پروفایل HTTPS مربوط به Caddy داخلی را فعال نکنید. در پراکسی معکوس موجود، یک زیردامنه جداگانه را به <code>http://127.0.0.1:4173</code> هدایت کنید؛ DNS و TLS را در پراکسی موجود تنظیم کنید. مقدار <code>PUBLIC_ORIGIN</code> در فایل محیطی باید با نشانی HTTPS واقعی مطابقت داشته باشد. هدرهای Host و Forwarded متناسب نیز باید حفظ شوند.</p>
</div>

```bash
sudo ss -ltnp | grep ':4173 ' || true
cd /opt/markaz
# After editing .env securely:
sudo docker compose up -d --build app
sudo docker compose ps
```

<div dir="rtl" align="right">
<p>اگر پورت ۴۱۷۳ نیز اشغال است، پورت میزبان را در فایل Compose به پورت آزاد دیگری روی loopback تغییر دهید و پورت داخلی کانتینر را ۴۱۷۳ نگه دارید. مقصد پراکسی و تونل SSH نیز باید اصلاح شوند. در نصب قدیمی، اگر متغیر DOMAIN از قبل روی دامنه واقعی تنظیم شده باشد، نصب‌کننده حتی بدون آرگومان دامنه ممکن است Caddy را فعال کند؛ در این حالت فایل محیطی را بررسی و از دستور صریح Compose استفاده کنید.</p>
<p>پایگاه داده PostgreSQL در تنظیمات فعلی مستقیماً روی پورت عمومی میزبان منتشر نمی‌شود. برای جزئیات به <a href="./compose.yaml">Compose</a> و <a href="./install.sh">اسکریپت نصب</a> مراجعه کنید.</p>
<h2>اجرای محلی و توسعه</h2>
<p>به Node.js نسخه ۲۲ یا بالاتر نیاز است. برای عملکرد کامل برنامه، بک‌اند و پایگاه داده نیز باید فعال باشند.</p>
</div>

```bash
npm ci
npm run dev
```

<div dir="rtl" align="right">
<p>سرور توسعه Vite روی نشانی <code>http://127.0.0.1:5173</code> اجرا می‌شود و درخواست‌های API و سلامت را به پورت ۴۱۷۳ ارسال می‌کند. بک‌اند را با Docker راه‌اندازی کنید یا پایگاه داده محلی و متغیرهای محیطی لازم را تنظیم کرده و دستور <code>npm start</code> را اجرا کنید.</p>
<h3>بررسی کد و آزمون‌ها</h3>
</div>

```bash
npm test
npm run check
npm run build
npm run secrets:scan
```

<div dir="rtl" align="right">
<h2>تنظیمات محیطی</h2>
<table dir="rtl">
<tr><th>متغیر</th><th>کاربرد</th></tr>
<tr><td><code>POSTGRES_PASSWORD</code></td><td>رمز پایگاه داده در Compose</td></tr>
<tr><td><code>DATABASE_URL</code></td><td>رشته اتصال PostgreSQL که Compose ایجاد می‌کند</td></tr>
<tr><td><code>SETUP_TOKEN</code></td><td>کد راه‌اندازی مدیر اولیه</td></tr>
<tr><td><code>SESSION_SECRET</code></td><td>کلید نشست با حداقل ۳۲ نویسه</td></tr>
<tr><td><code>DATA_ENCRYPTION_KEY</code></td><td>کلید رمزگذاری با ۶۴ نویسه هگزادسیمال</td></tr>
<tr><td><code>PUBLIC_ORIGIN</code></td><td>نشانی عمومی HTTPS برنامه در صورت تنظیم</td></tr>
<tr><td><code>DOMAIN</code></td><td>دامنه Caddy؛ در Compose نیز باید مقدار داشته باشد</td></tr>
<tr><td><code>ALLOWED_AGENT_HOSTS</code></td><td>میزبان‌های مجاز عامل پایش، اختیاری</td></tr>
</table>
<p>کلیدهای اصلی به‌صورت خودکار توسط نصب‌کننده ساخته می‌شوند. فایل محیطی، کلیدهای محرمانه و نسخه‌های پشتیبان را در Git ثبت نکنید. نسخه امن فایل محیطی و کلید رمزگذاری را نیز در کنار پشتیبان پایگاه داده و با کنترل دسترسی نگهداری کنید.</p>
<h2>پشتیبان‌گیری و به‌روزرسانی</h2>
<p>قبل از به‌روزرسانی، از پایگاه داده و فایل محیطی پشتیبان امن تهیه کنید. دستورات زیر را در پوشه نصب اجرا کنید:</p>
</div>

```bash
sudo bash backup-db.sh
sudo git pull --ff-only
sudo docker compose up -d --build app
sudo docker compose ps
```

<div dir="rtl" align="right">
<p>اسکریپت پشتیبان‌گیری فایل‌های زمان‌دار PostgreSQL را در پوشه <code>backups/</code> ذخیره می‌کند. داده‌ها در حجم دائمی <code>pg_data</code> نگهداری می‌شوند. از دستور حذف حجم‌ها مانند <code>docker compose down -v</code> خودداری کنید، مگر اینکه عمداً قصد حذف داده‌ها را داشته باشید. قابلیت بازیابی نسخه پشتیبان را جداگانه آزمایش کنید.</p>
<h2>ساختار پروژه</h2>
<table dir="rtl">
<tr><th>مسیر</th><th>کاربرد</th></tr>
<tr><td><code>src/</code></td><td>صفحات React، ویجت‌ها، سبک‌ها و تنظیمات رابط</td></tr>
<tr><td><code>server/</code></td><td>API، پایگاه داده، امنیت و منطق برنامه</td></tr>
<tr><td><code>agent/</code></td><td>عامل پایش سرورها</td></tr>
<tr><td><code>public/</code></td><td>آیکون‌ها و فایل‌های PWA</td></tr>
<tr><td><code>scripts/</code></td><td>ابزارهای استقرار و بررسی اطلاعات محرمانه</td></tr>
<tr><td><code>tests/</code></td><td>آزمون‌های خودکار</td></tr>
<tr><td><code>compose.yaml</code> و <code>Dockerfile</code></td><td>پیکربندی و ساخت محیط اجرا</td></tr>
<tr><td><code>install.sh</code> و <code>backup-db.sh</code></td><td>نصب و پشتیبان‌گیری</td></tr>
<tr><td><code>README-fa.md</code></td><td>راهنمای نصب فارسی موجود</td></tr>
</table>
<h2>مشارکت و مجوز</h2>
<p>پیشنهادها و گزارش خطا را از طریق <a href="https://github.com/Hosseinmehrfard/Personal-Dashboard/issues">Issues</a> ثبت کنید. برای مشارکت، از Fork و Pull Request استفاده کنید و قبل از ارسال تغییرات، آزمون‌ها و ساخت پروژه را اجرا کنید. در نسخه بررسی‌شده فایل LICENSE وجود ندارد؛ عمومی بودن مخزن به معنای داشتن مجوز متن‌باز نیست.</p>
<p>حساب نگهدارنده پروژه: <a href="https://github.com/Hosseinmehrfard">Hosseinmehrfard</a></p>
</div>

---

<div align="center"><a href="#preview">Back to preview / بازگشت به پیش‌نمایش</a></div>
