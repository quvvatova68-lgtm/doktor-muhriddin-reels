# Odat va Moliya — Android ilova

«12 недель в году» (Brayan Moran) usulidagi reja, Brayan Treysi odatlari, pomidor (Pomodoro) taymeri va moliya hisobi. Ilova `www/index.html` faylida (oddiy HTML/JS), Android uchun Capacitor bilan o'ralgan.

## Imkoniyatlar
- **12 hafta** — sikl: 12 ish haftasi + 13-xulosa haftasi; orzu (uzoq muddat va 3 yil), har yo'nalish uchun 12 haftalik o'lchanadigan maqsad (lag), haftalik bajarilish bahosi 85% chegarasi bilan, haftalik xulosa (WAM) va vaqt bloklari (strategik, bufer, erkin), sikl xulosasi.
- **Brayan Treysi** — «Qurbaqani yeng» (kunning eng qiyin ishi birinchi), ABCDE ustuvorlik, kunlik maqsadlarni har kuni yozish, ertangi kunni kechqurun rejalash.
- **Ideal men** — kunlik check-in: uyqu (yotish/turish, sifat), sport (JSST me'yori: 150 daq kardio + 2 kuch mashqi haftasiga), qadam, suv, energiya va kayfiyat, vazn; ertalabki/kechki tartib, tashqi ko'rinish va to'g'ri dam olish ro'yxatlari (tahrirlanadi); ideal versiya tavsifi, hayot g'ildiragi (7 soha, oylik baho), kiyinish qoidalari va kapsula garderob; tahlil (uyqu barqarorligi, uyqu va energiya bog'liqligi, sport haftalari, odatlar reytingi).
- **Ruhlantirish** — har kuni yangi qisqa so'z va kechagi natijaga qarab yo'l-yo'riq, bajarilgan har ish «ovoz» va darajalar, kichik g'alabalarda bayram effekti (qurbaqa, 100% kun, 85% hafta, ideal kun 80%+), eslatmalar qisqa va yig'ilgan.
- **Ilova o'zi so'raydi** — ertalab (uyqu, energiya, qurbaqa, maqsadlar, ertalabki tartib, oy boshida hayot g'ildiragi) va kechqurun (har taktika «bajardingizmi?», sport, suv, kayfiyat, dam olish, shukr, ertangi qurbaqa, yakshanba — haftalik xulosa) bitta-bitta savol bilan; ochilganda o'zi boshlanadi, APK'da belgilangan soatda bildirishnoma keladi.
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

## Telefonda ruxsatlar
- Bildirishnomalar (Android 13+ da ilova o'zi so'raydi) — ertalabki/kechki savollar va pomidor tugashi uchun.
- Aniq vaqtli eslatmalar uchun «Signallar va eslatmalar» ruxsati va batareya tejashdan chiqarish tavsiya etiladi (Xiaomi, Samsung va b.).
- Kamera, joylashuv, kontaktlar kerak emas; ma'lumot faqat telefonda saqlanadi.

## Dizayn

- Shriftlar Adobe Fonts tavsiyasi asosida tanlangan: sarlavha va raqamlar uchun **Montserrat**, matn uchun **Fira Sans**. Ikkalasi ham OFL litsenziyali va `www/fonts/` ichida, shuning uchun ilova internetsiz ham shu ko'rinishda ishlaydi.
- Ranglar: to'q fon, energiya uchun oltin-to'q sariq gradient, bajarilgan ishlar uchun yashil, ogohlantirish uchun marjon rang.
- Pastki menyu suzuvchi panel, ikonkalar SVG chizilgan, faol bo'lim gradient bilan ajratiladi.
- Ilova ikonkasi va splash ekrani shu uslubda: gradient halqa, uchida uchqun, ichida yashil belgi. Ularni `node icon-src.js` qayta chizadi.

## Yo'nalishlarni boshqarish

«Hafta» bo'limida «✎ Reja» ni bosing:
- yo'nalish nomini bossangiz — nomi, rangi, tartibi (↑/↓) va o'chirish;
- pastdagi «＋ Yangi yo'nalish» — yangi soha qo'shish.
O'zgarish shu va keyingi haftalarga qo'llanadi, o'tgan haftalar tarixi saqlanadi. Nom o'zgarsa, 12 haftalik maqsad ham yangi nomga ko'chadi.

## Pomidor va maqsadlar

- Har bir taktikaga «Kuniga necha pomidor» berish mumkin («Hafta» → «✎ Reja» → taktika nomi). Berilmasa, nomidagi son («6 помидора») olinadi.
- Pomidor ekranida taktika yo'nalishlar bo'yicha guruhlab tanlanadi; har pomidor shu taktikaga va yo'nalishga yoziladi, kunlik son bajarilsa taktika o'zi belgilanadi.
- «Bu hafta maqsadlar bo'yicha» kartasi: har yo'nalishda bajarilgan / rejadagi pomidorlar va jami soat.
- «12 hafta» bo'limida har maqsad ostida shu siklda unga sarflangan pomidorlar va soat ko'rinadi.

## Odatlar davriyligi

«Ideal men» ro'yxatlarida har odatga davriylik beriladi (⏱ tugmasi): har kuni, 2/3 kunda bir, haftada bir, 2 haftada bir yoki «so'ralmasin». Ilova odatni faqat vaqti kelganda so'raydi va ideal kun bahosiga ham faqat shularni qo'shadi. Tashqi ko'rinish odatlari (soch, soqol, tirnoq, poyabzal, dush, tish, kiyim, qaddi-qomat) standart holatda umuman so'ralmaydi; kerak bo'lsa ⏱ orqali yoqiladi.

## Moliya: har kuni 21:00 da

Ilova har kuni belgilangan vaqtda (standart 21:00, Sozlamalarda «💸 Moliya») o'zi so'raydi: avval bugungi xarajatlar (summa → kategoriya → hisob → izoh, bir nechta qo'shish mumkin), keyin kirim, oxirida kun va oy yakuni. APK'da shu vaqtda bildirishnoma keladi; kechki savollar bilan vaqti bir xil bo'lsa, ikkalasi bitta «🌙 Kun yakuni» bildirishnomasiga birlashadi (avval kechki savollar, keyin moliya). «Bugun» va «Moliya» bo'limlarida ham kiritish tugmasi bor.

## Kun davomidagi eslatmalar

Asosiy bildirishnomalardan tashqari kuniga 3 ta eslatma (standart 10:00, 14:00, 17:30; Sozlamalarda o'zgartiriladi yoki o'chiriladi). Matn holatga qarab tuziladi: ertalab — qurbaqa, tushda — bajarilgan ulush va keyingi pomidor, kechqurun — qolgan ishlar. Reja bajarilsa — bitta tabrik, qolganlari chiqmaydi. Ilova har yopilganda eslatmalar yangi holat bilan qayta qo'yiladi.

## Faqat bugungi kun belgilanadi

«Hafta» jadvalida bajarilganini faqat bugungi ustunda belgilash mumkin; o'tgan va kelgusi kunlar qulflangan (xira). Rejani («✎ Reja») istalgan kun uchun o'zgartirish mumkin. Kechagi kunni keyin to'ldirish taklifi ham olib tashlandi.

## O'yin: Kombo, ovozlar, boss va mukofot

- **Kombo.** Har bir vazifaning *minimumi* bor (½ katak). Kun yakunida kamida minimum bajarilgan bo'lsa (rejaning 50%+), kombo +1. Reja 85%+ bo'lsa, bu ideal kun va shu kun ovozlari ×2.
- **Qalqon 🛡.** Bitta bo'sh kun komboni buzmaydi, faqat muzlatadi. Ikki kun ketma-ket bo'sh qolsa, kombo 0 ga tushadi. Minimum bajarilgan kuni qalqon qaytadi. Reja yo'q kunlar va 13-hafta (tiklanish) komboni buzmaydi.
- **Kombo darajalari:** 3 kun 🔸 ×1.2 · 7 kun 🔥 ×1.5 · 21 kun ⚡ ×2 · 66 kun 💎 ×3 (ovoz bonusi).
- **Ovozlar va o'ziga xoslik.** Har bajarilgan ish o'sha insonga bitta ovoz beradi: yo'nalishlar, Sog'lom tana (sport, suv, 7+ soat uyqu), Xotirjam ong (dam olish, shukr), Intizomli inson (tartiblar, qurbaqa, ko'rib chiqish), Tartibli moliya. «Bugun» sahifasida «Kim bo'lib boryapman» kartasi bor.
- **Boss 👾.** Har bir 12 haftalik maqsadning jon chizig'i bajarilgan taktikalar bilan kamayadi.
- **Hafta mukofoti 🎁.** 85% uchun oldindan belgilanadi. Ostona o'tilganda «Mukofot ochildi!» chiqadi.
- **Komboni qutqarish.** Qalqon ishlatilgan kuni «Bugun» sahifasida va 17:30 dagi eslatmada «🛡 Komboni qutqaring!» deb eslatiladi.

## Video o'yin (`www/game.js`)

«Bugun» sahifasining tepasidagi jonli sahna o'yinni ochadi. Hammasi canvas'da chiziladi, ovozlar WebAudio bilan yaratiladi, internet kerak emas.

- **Zarba faqat hayotdagi ishdan keladi:** minimum — 1, to'liq — 2, qurbaqa +1, ideal kun +1. Yurak (jon) kunlik ovozlardan tiklanadi.
- **Jang:** belgi yashil joyga kelganda urish aniq zarba beradi (12, oddiysi 10). 3 ta aniq zarbadan keyin super zarba (15). Har ikkinchi zarbadan keyin maxluq hujum qiladi, uni halqa yopilganda to'sish kerak.
- **Har kun — bitta hudud:** 7 kun, 7 manzara, har birida o'z maxluqi (joni `kun rejasi × 17`, ya'ni 85%). Hudud kulrang, ishlar bajarilgani sari rangga kiradi. Kelajak kunlari yopiq, o'tgan kunlarda qolgan zarbalarni ishlatsa bo'ladi.
- **Qora qal'a:** haftaning bosh maxluqi. Ozod hudud 3 zarba, minimum bajarilgan kun 1 zarba beradi; rejali kunlarning ~70% i ozod bo'lsa yetadi. 12 hafta — 12 bosh maxluq, 13-hafta — tiklanish.
- **Poyga:** haftalik reja foizi bo'yicha o'tgan haftadagi o'zingiz (soya) bilan; o'tgan hafta bo'lmasa — 85% maqsad. O'zib ketsangiz, haftada bir marta 60 oltin. Orqada qolish jazosiz.
- **Do'kon** buyumlari faqat ko'rinish uchun, kuch bermaydi.
- Holat `S.G` da saqlanadi va zaxira nusxaga kiradi.

**Ovozlar (`www/snd/`)**: `jang.mp3` — kod bilan yozilgan uzluksiz musiqa (30,476 s), `v0–v11.mp3` — 12 maxluqning gapi (sun'iy ovoz), `olga.mp3` — super zarba. 🎵 tugmasi: hammasi → musiqasiz → ovozsiz.

**GitHub Actions** (`.github/workflows/tracker-apk.yml`): har push'da `tests/game.test.js` ishlaydi va APK yig'iladi (Actions → Artifacts). `TRACKER_KEYSTORE_B64` maxfiy kaliti bo'lsa, APK eski ilova ustidan o'rnatiladi.
