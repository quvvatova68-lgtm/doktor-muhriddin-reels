# doktor-muhriddin-reels

Buxoro stomatologi uchun Instagram Reels va multfilm qismlarini tayyorlash loyihasi (Remotion).

## Tarkibi
- `src/` — Remotion kompozitsiyalari. Asosiysi: `src/explainer/ReelV3.tsx` (9:16 Reels, so'zma-so'z subtitr, grafik sahnalar, oxirgi kartochka).
- `public/` — shriftlar (Bebas Neue, Marck Script, Caveat, Montserrat, Noto Color Emoji — barchasi SIL OFL litsenziyasida).
- `tools/` — yordamchi skriptlar:
  - `audio_mix.py`, `sfx_track.py` — ovoz, musiqa va effektlarni miks qilish;
  - `segment_alpha.py` — odamni fondan ajratib, shaffof video yasash (MediaPipe);
  - `gemini_image.py` — Gemini API orqali rasm chizish (kalit kodda saqlanmaydi);
  - `character_vector.py` — oddiy vektor multfilm qahramoni.

## Nimalar kiritilmagan
Repozitoriy ochiq (public), shuning uchun shifokorning videolari, suratlari va ovoz yozuvlari bu yerga yuklanmaydi (`.gitignore`ga qarang). Render qilishdan oldin ularni `public/` papkasiga qo'lda qo'ying: `doctor.mp4`, `doctor_alpha.webm`, `doc_sticker2.png`, `audio_v5.m4a`.

## Ishga tushirish
```bash
npm install
npx remotion studio          # ko'rib chiqish
npx remotion render ReelV3 out/reel.mp4
```
`remotion.config.ts`dagi brauzer yo'li bulutli sessiyaga moslangan; boshqa kompyuterda o'sha qatorni o'chiring.
