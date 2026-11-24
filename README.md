# kinaku-frontend

Antarmuka situs Kinaku: edukasi neuropati perifer, latihan kaki, monitoring mandiri, dan area admin puskesmas.

Repositori ini hanya memakai branch `main`. API ada di [kinaku-backend](https://github.com/tansu317/kinaku-backend).

## Stack

React 19, Vite, TypeScript, Tailwind CSS.

## Lokal

```powershell
npm install
copy .env.example .env
npm run dev
```

Situs lokal: http://localhost:5173

`VITE_API_URL` di `.env` menunjuk ke API. Untuk produksi, isi `https://api.kinaku.id/api` lalu jalankan `npm run build`. Isi folder `dist/` yang diunggah ke document root domain utama.
