# 🏥 Tibbiy Ko'chirma Platformasi

O'zbekiston Respublikasi Sog'liqni Saqlash Vazirligi 027-raqamli tibbiy hujjat shakli asosida qurilgan **raqamli tibbiy ko'chirma tizimi**.

## Texnologiyalar

### Backend
- **NestJS** — asosiy framework
- **Prisma ORM** — ma'lumotlar bazasi bilan ishlash
- **PostgreSQL** — ma'lumotlar bazasi
- **JWT** — autentifikatsiya
- **class-validator / class-transformer** — validatsiya

### Frontend
- **React + TypeScript** — UI
- **React Router** — sahifalar orasida o'tish
- **Tailwind CSS** — dizayn
- **Axios** — API so'rovlari

---

## O'rnatish va ishga tushirish

### 1. Docker orqali (tavsiya etiladi)

```bash
# Loyihani klonlash
git clone <repo-url>
cd medical-platform

# Ishga tushirish
docker-compose up -d

# Ilovani ochish
# Frontend: http://localhost:5173
# Backend API: http://localhost:3000/api
```

### 2. Qo'lda o'rnatish

#### PostgreSQL

```bash
# PostgreSQL o'rnatish va database yaratish
createdb medical_platform
```

#### Backend

```bash
cd backend

# Kutubxonalarni o'rnatish
npm install

# .env faylini sozlash
cp .env.example .env
# .env faylini tahrirlash: DATABASE_URL ni o'zgartiring

# Ma'lumotlar bazasini yaratish
npx prisma migrate dev --name init

# Ishga tushirish
npm run start:dev
```

#### Frontend

```bash
cd frontend

# Kutubxonalarni o'rnatish
npm install

# .env faylini sozlash
cp .env.example .env
# VITE_API_URL=http://localhost:3000/api

# Ishga tushirish
npm run dev
```

---

## Foydalanish

### 1. Ro'yxatdan o'tish / Kirish

- `/login` sahifasiga kiring
- Login va parol bilan kiring
- Birinchi marta `/api/auth/register` orqali hisob yarating

### 2. Bemor qo'shish

1. **Bemorlar** bo'limiga o'ting
2. **"Yangi bemor"** tugmasini bosing
3. F.I.Sh., tug'ilgan sana, manzil, telefon kiriting
4. Saqlang

### 3. Ko'chirma yozish

1. Bemorni toping (qidiruv orqali)
2. Bemor sahifasiga kiring
3. **"Yangi ko'chirma"** tugmasini bosing
4. Shaklni to'ldiring (hujjatga 1:1 mos)
5. Saqlang

### 4. Ko'chirma ko'rish va chop etish

1. Ko'chirmani oching
2. **"Ko'rish"** — to'liq hujjat ko'rinadi
3. **"Chop etish"** — brauzer print dialogi ochiladi (A4 formatda)
4. **"Tahrirlash"** — tahrirlash mumkin

### 5. Bemor tarixi

- Bemor sahifasida barcha ko'chirmalar sanasi bilan ko'rinadi
- Har bir ko'chirmaga kirish mumkin

---

## API Endpoints

### Auth
```
POST /api/auth/register  — ro'yxatdan o'tish
POST /api/auth/login     — kirish
```

### Patients
```
GET    /api/patients           — barcha bemorlar (search query bilan)
GET    /api/patients/:id       — bitta bemor + uning tarixi
POST   /api/patients           — yangi bemor
PUT    /api/patients/:id       — bemorni tahrirlash
```

### Records
```
GET    /api/records                    — barcha ko'chirmalar
GET    /api/records/patient/:patientId — bemor ko'chirmalari
GET    /api/records/:id                — bitta ko'chirma
POST   /api/records                    — yangi ko'chirma
PUT    /api/records/:id                — tahrirlash
DELETE /api/records/:id                — o'chirish
```

---

## Ma'lumotlar bazasi sxemasi

```
User (Shifokorlar)
├── id, username, password, fullName, role
└── → MedicalRecord[]

Patient (Bemorlar)
├── id, fullName, birthDate, address, phone
└── → MedicalRecord[]

MedicalRecord (Ko'chirmalar)
├── Hujjat bo'limlari (1-7)
├── Laborator tekshiruvlar
├── Davolanish (JSON)
└── Tavsiyalar
```

---

## Loyiha tuzilishi

```
medical-platform/
├── backend/
│   ├── src/
│   │   ├── auth/          — JWT autentifikatsiya
│   │   ├── patients/      — bemorlar CRUD
│   │   ├── records/       — ko'chirmalar CRUD
│   │   ├── prisma/        — DB ulanish
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── prisma/
│       └── schema.prisma
├── frontend/
│   └── src/
│       ├── api/           — axios client
│       ├── components/    — umumiy komponentlar
│       ├── hooks/         — useAuth
│       └── pages/         — sahifalar
└── docker-compose.yml
```
