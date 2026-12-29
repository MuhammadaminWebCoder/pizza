# React Pizza

Pizza buyurtma qilish sayti: menyu, kategoriyalar, saralash, savat, buyurtma va akkaunt.

![React Pizza](docs/screenshot.jpg)

## Imkoniyatlar

- Kategoriya bo'yicha filtr, mashhurlik, narx va nom bo'yicha saralash
- Xamir turi va o'lchamini tanlash, narx o'lchamga qarab o'zgaradi
- Savat: sonini o'zgartirish, o'chirish, umumiy summa
- Buyurtma berish formasi, telefon raqamini tekshirish bilan
- Ro'yxatdan o'tish va kirish (demo)
- Telefon va kompyuterga moslashgan dizayn

## Texnologiyalar

Next.js 15, React 19, TypeScript, Tailwind CSS 4, Redux Toolkit, TanStack Query, Radix UI, json-server.

## Ishga tushirish

```bash
npm install
cp .env.example .env
npm run dev:full
```

Sayt: http://localhost:3000, demo API: http://localhost:5000

Demo akkaunt: `demo@pizza.uz` / `123456`

## Tuzilishi

```
app/          sahifalar (bosh sahifa, savat, kirish, ro'yxatdan o'tish)
modules/      sahifa bo'limlari
components/   qayta ishlatiladigan komponentlar
lib/          API, servislar, hook'lar, Redux store
db.json       demo ma'lumotlar
```

> Akkaunt tizimi faqat namoyish uchun: json-server parollarni oddiy matn holida saqlaydi, haqiqiy parol kiritmang.
