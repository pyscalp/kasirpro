# KasirPRO - Aplikasi Point of Sale Modern

Ini adalah proyek website untuk KasirPRO, sebuah aplikasi Point of Sale (POS) yang dirancang untuk UMKM. Dibuat menggunakan Vite dan Tailwind CSS.

## Halaman

-   Login (`index.html`)
-   Dashboard (`dashboard.html`)
-   POS Kasir (`pos.html`)
-   Manajemen Master (`master.html`)
-   Laporan (`laporan.html`)
-   Manajemen Stok (`stok.html`)

## Cara Menjalankan Proyek

1.  **Install Dependencies**:
    Pastikan Anda memiliki Node.js terinstall. Buka terminal di folder proyek dan jalankan:
    ```bash
    npm install
    ```

2.  **Jalankan Development Server**:
    Setelah instalasi selesai, jalankan perintah berikut untuk memulai server pengembangan lokal:
    ```bash
    npm run dev
    ```
    Aplikasi akan berjalan di `http://localhost:3000`. Anda bisa mengakses halaman lain dengan menambahkan nama filenya, contoh: `http://localhost:3000/dashboard.html`.

3.  **Build untuk Produksi**:
    Untuk membuat versi produksi yang siap di-deploy, jalankan:
    ```bash
    npm run build
    ```
    File hasil build akan tersedia di dalam folder `dist`. Folder ini yang siap untuk di-deploy ke platform seperti Netlify.