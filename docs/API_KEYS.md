# Panduan Penggantian API Key — PantryCraft (`themealdb-web`)

Aplikasi ini berjalan sebagai **static SPA** tanpa modal/tombol API Key di antarmuka web. Kunci API dibaca pada waktu build melalui environment variable Vite:

- `VITE_MEALDB_API_KEY` *(opsional)*: jika tidak diset atau bernilai kosong, aplikasi otomatis memakai public test key gratis **`1`** dari TheMealDB (`https://www.themealdb.com/api/json/v1/1/...`).

---

## 1. Mengganti Key via GitHub Actions Secrets (Produksi / GitHub Pages)

Jika Anda berlangganan API key berbayar (Patreon TheMealDB) atau ingin memutar key secara berkala tanpa menyentuh source code Git:

### A. Melalui GitHub Web UI
1. Buka repositori `anantyan/themealdb-web` di GitHub.
2. Masuk ke **Settings** → **Secrets and variables** → **Actions**.
3. Klik **New repository secret** (atau ikon pensil untuk memperbarui secret yang sudah ada).
4. Isi:
   - **Name**: `VITE_MEALDB_API_KEY`
   - **Secret**: API key baru Anda.
5. Klik **Add secret** / **Update secret**.
6. Jalankan ulang deployment: buka tab **Actions** → pilih workflow **CI & Deploy GitHub Pages** → klik **Run workflow** (`main`) agar bundle statis terbaru ter-build ulang dengan key baru.

### B. Melalui GitHub CLI (`gh`)
```bash
echo "KEY_BARU_ANDA" | gh secret set VITE_MEALDB_API_KEY --repo anantyan/themealdb-web
gh workflow run ci-deploy.yml --repo anantyan/themealdb-web
```

---

## 2. Pengembangan Lokal (`.env.local`)

File `.env.local` otomatis diabaikan oleh `.gitignore`:

```bash
cp .env.example .env.local
# Edit VITE_MEALDB_API_KEY di .env.local jika ingin memakai key kustom
npm run dev
```
