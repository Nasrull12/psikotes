Next.js Posts App

Aplikasi sederhana Next.js untuk menampilkan data dari dummy API jsonplaceholder.typicode.com/posts.

Fitur:
- Fetch data menggunakan SWR melalui service terpisah.
- Tampilkan data dalam tabel dengan kolom No, Title, Actions.
- Modal menampilkan detail post (title + body).
- Loading dan error handling saat fetch data.
- Struktur kode rapi dengan page, components, dan services.

Struktur folder:
src/app/posts/page.tsx
src/components/DataTable.tsx
src/components/PostModal.tsx
src/services/postService.ts

Cara menjalankan:
1. git clone https://github.com/Nasrull12/psikotes.git
2. npm install
3. npm run dev
4. Buka http://localhost:3000/posts
