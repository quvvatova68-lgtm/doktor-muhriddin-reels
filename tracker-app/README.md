# Odat va Moliya — Android ilova

«12 недель в году» (Brayan Moran) usulidagi reja, Brayan Treysi odatlari, pomidor (Pomodoro) taymeri va moliya hisobi. Ilova `www/index.html` faylida (oddiy HTML/JS), Android uchun Capacitor bilan o'ralgan.

## Imkoniyatlar
- **12 hafta** — sikl: 12 ish haftasi + 13-xulosa haftasi; orzu (uzoq muddat va 3 yil), har yo'nalish uchun 12 haftalik o'lchanadigan maqsad (lag), haftalik bajarilish bahosi 85% chegarasi bilan, haftalik xulosa (WAM) va vaqt bloklari (strategik, bufer, erkin), sikl xulosasi.
- **Brayan Treysi** — «Qurbaqani yeng» (kunning eng qiyin ishi birinchi), ABCDE ustuvorlik, kunlik maqsadlarni har kuni yozish, ertangi kunni kechqurun rejalash.
- **Bugun** — bugungi vazifalar, bir bosishda «qisman» / «bajarildi», har vazifadan pomidor boshlash.
- **Hafta** — haftalik jadval, «Reja» rejimida kunlarni belgilash, vazifa qo'shish/tahrirlash/o'chirish (o'zgarish keyingi haftalarga ham o'tadi).
- **Pomidor** — ish/tanaffus/uzun tanaffus, vaqtini sozlash; nomida son bor vazifalar («6 помидора турецкий язык») maqsad sifatida o'qiladi va pomidorlar tugaganda vazifa avtomatik belgilanadi. APK ichida ilova yopiq bo'lsa ham vaqt tugaganda bildirishnoma keladi.
- **Statistika** — haftalik foiz, reja hajmi va natija, hafta kunlari bo'yicha, vazifalar reytingi, ketma-ket kunlar.
- **Moliya** — hisoblar balansi (boshlang'ich qoldiq + kirim − chiqim), kirim qo'shish, oylik kategoriyalar; «Копилка» xarajat emas, jamg'arma sifatida hisoblanadi.
- **Sozlama** — eski ilovaning JSON eksportini import (Telegramdan bo'lib kelgan matn ham tozalanadi, takror vazifalar birlashtiriladi), zaxira nusxa olish.

Eski ilovadagi kamchiliklar uchun ogohlantirishlar: reja oxirgi haftalardagi natijadan ancha katta bo'lsa, o'tgan kunlar belgilanmay qolsa, daromad kiritilmagan bo'lsa.

Ma'lumotlar faqat telefonda (localStorage) saqlanadi, internet kerak emas.

## APK yig'ish
Kerak: Node.js 24+, JDK 21, Android SDK (`ANDROID_HOME`).
```bash
npm install
npm run apk     # android/app/build/outputs/apk/debug/app-debug.apk
```
