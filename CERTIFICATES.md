# Sertifikat dan About Me

Halaman utama memiliki hero ringkas dan bagian About Me dengan foto wisuda, profil dari CV, ringkasan pendidikan, domisili, email, dan tombol CV. Gaya mengikuti susunan referensi pengguna dengan palet monokrom.

Tujuh dokumen unik dari arsip pengguna disimpan di `certificates/`. Satu duplikat identik seminar holistic care 2025 tidak dimasukkan dua kali. Isi kartu dan keterangan detail terdapat di `index.html`; pratinjau berasal dari dokumen asli, tanpa perubahan pada isinya. Berkas asli PDF tetap utuh, termasuk tanda tangan elektronik. Dua pelatihan lain dari CV tetap dicantumkan sebagai teks karena dokumennya tidak ada dalam arsip.

`certificates.js` mengatur putaran, tombol geser, drag dengan mouse, jeda, dan dialog detail. Geser sentuh memakai scroll bawaan browser. Putaran berhenti saat kartu disorot, menerima fokus, detail terbuka, halaman tidak aktif, atau pengguna mulai menggeser. Preferensi reduced motion mematikan putaran otomatis secara default. Tombol Putar dapat mengaktifkannya atas pilihan pengguna. Tanpa JavaScript, daftar tetap bisa digeser dan tautan membuka dokumen asli.

Untuk menambah sertifikat, tambahkan satu tautan `.certificate-card` di `#certificateTrack`, beserta atribut judul, tanggal, penerbit, deskripsi, dan pratinjau. Perbarui jumlah dokumen pada teks kontrol. Gambar hasil scan yang tidak terbaca jelas sebaiknya diganti dengan sumber beresolusi lebih tinggi.

## Verifikasi perubahan

- PASS: tujuh kartu asli; duplikat visual tidak menjadi urutan tab atau isi tambahan bagi pembaca layar.
- PASS: tombol kiri/kanan, putaran otomatis, jeda, reduced motion, drag mouse, dan loop dua arah diuji di Chromium.
- PASS: ketujuh dialog menampilkan judul dan gambar yang sesuai serta tautan dokumen asli; Escape dan tombol tutup bekerja, fokus kembali ke kartu.
- PASS: menu seluler, tema gelap, dan lebar 320, 375, 768, 1440 piksel diuji; tidak ada overflow halaman atau galat JavaScript.
- PASS: screenshot About Me, carousel, dan dialog diperiksa pada desktop dan ponsel; palet monokrom memakai token warna yang sama pada kedua tema.
- PASS: tautan dan aset pada kelima halaman diperiksa; tidak ada tujuan lokal yang hilang.
- R-17/R-18/R-23/R-38: nama, tanggal, kualifikasi, dan uraian bersumber dari CV dan dokumen pengguna; tidak ada testimoni atau angka rekaan.
- R-19/R-24/R-26/R-32/R-34/R-35/R-39: loop diminta pengguna; tersedia jeda, kontrol keyboard, label, fokus terlihat, modal native, reduced motion, dan tema terang/gelap.
- R-03/R-25/R-40: layout responsif; teks memakai warna netral berkontras tinggi; ukuran media dicadangkan. Gambar sertifikat asli tetap berwarna demi keterbacaan dokumen.
- Arah visual: susunan hero dan About Me berasal dari referensi pengguna; foto milik pengguna; warna mengikuti instruksi monokrom sebelumnya. Bagian lain dipertahankan.
