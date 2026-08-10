# 7-exam — Backend (NestJS + PostgreSQL)

## O'rnatish

```bash
npm install
```

`.env.example` faylini `.env` qilib nusxalang va PostgreSQL ma'lumotlaringizni kiriting:

```bash
cp .env.example .env
```

PostgreSQL'da bazani oldindan yarating:

```sql
CREATE DATABASE crm_panel;
```

## Ishga tushirish

```bash
npm run start:dev
```

Server: `http://localhost:3000/api`
Yuklangan rasmlar: `http://localhost:3000/uploads/<fayl-nomi>`

`synchronize: true` bo'lgani uchun jadvallar avtomatik yaratiladi (faqat development uchun, production'da TypeORM migration ishlating).

## API endpointlar

### Guruhlar `/api/groups`
- `GET /api/groups?search=` — barcha guruhlar
- `GET /api/groups/:id` — bitta guruh (o'quvchilari bilan)
- `POST /api/groups` — yangi guruh (`multipart/form-data`, fayl maydoni: `teacherPhoto`)
- `PATCH /api/groups/:id` — tahrirlash
- `DELETE /api/groups/:id` — o'chirish

### O'quvchilar `/api/students`
- `GET /api/students?groupId=&search=`
- `GET /api/students/:id`
- `POST /api/students` — (`multipart/form-data`, fayl maydoni: `photo`)
- `PATCH /api/students/:id`
- `DELETE /api/students/:id`

### To'lovlar `/api/payments`
- `GET /api/payments?search=`
- `GET /api/payments/:id`
- `POST /api/payments` — `{ studentId, direction, teacherName, paymentDate }`
- `DELETE /api/payments/:id`

### Davomat `/api/attendance`
- `GET /api/attendance?groupId=&date=YYYY-MM-DD`
- `GET /api/attendance/absentees?groupId=&date=YYYY-MM-DD` — kelmaganlar
- `POST /api/attendance` — `{ groupId, date, entries: [{ studentId, present }] }`
- `DELETE /api/attendance/:id`

### Murojatlar `/api/inquiries`
- `GET /api/inquiries`
- `GET /api/inquiries/:id`
- `POST /api/inquiries` — `{ studentName, phone, note }`
- `DELETE /api/inquiries/:id`

### Statistika (Xisobot sahifasi) `/api/stats`
- `GET /api/stats/summary` — jami o'quvchi, guruh, tark etgan, o'qituvchi soni
- `GET /api/stats/monthly` — oylik statistika (grafik uchun)

## Fayl yuklash haqida

Rasm maydonlari (`teacherPhoto`, `photo`) `multipart/form-data` bilan yuboriladi. Faqat `jpg, jpeg, png, webp`, maksimal 5MB. Fayllar `/uploads` papkasiga saqlanadi va `/uploads/<fayl>` orqali ochiladi.
