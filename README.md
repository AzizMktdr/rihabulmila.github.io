# Portofolio bidan

Profil saat ini diisi dari CV Rihabul Mila yang diberikan pemilik. Tombol hero membuka `CV-Rihabul-Mila.pdf`; foto profil hasil ekstraksi CV disimpan di `images/rihabul-mila.jpg`. Saat memperbarui CV, ganti PDF dan sesuaikan isi halaman secara manual.

Pemetaan halaman dan kunci galeri yang dipertahankan agar tautan lama tetap bekerja:

| Halaman / kunci di kegiatan.js | Pengalaman |
| --- | --- |
| praktik-kebidanan | Rumah Sakit Kabupaten Tangerang, 2025–2026 |
| kelas-ibu-hamil | Puskesmas Pamulang, 2025 |
| pendampingan-ibu-bayi | Puskesmas Pondok Benda, 2025 |
| kesehatan-masyarakat | Klinik Bersalin Bidan Rina Sundari, 2025 |

Daftar kegiatan PKL pada halaman detail merupakan ringkasan keseluruhan dari CV, bukan klaim pembagian tugas per fasilitas. Foto kegiatan dan berkas sertifikat belum diberikan; tidak ada foto atau dokumen pengganti yang dibuat.

## Halaman pengalaman dan foto kegiatan

Keempat kartu pengalaman membuka halaman HTML tersendiri di folder `projects/`. Setiap halaman memiliki ringkasan, tempat, waktu, peran, cerita, galeri, dan tautan kembali. Ubah cerita langsung pada berkas HTML kegiatan yang sesuai.

Simpan foto di folder kegiatan masing-masing:

```text
images/kegiatan/praktik-kebidanan/
images/kegiatan/kelas-ibu-hamil/
images/kegiatan/pendampingan-ibu-bayi/
images/kegiatan/kesehatan-masyarakat/
```

Kemudian daftarkan foto di `kegiatan.js`. Contoh setelah menyimpan `foto-01.jpg`:

```js
window.fotoKegiatan = {
  'praktik-kebidanan': [
    {
      src: 'images/kegiatan/praktik-kebidanan/foto-01.jpg',
      alt: 'Deskripsi singkat isi foto',
      caption: 'Keterangan kegiatan dan tanggal'
    }
  ],
  'kelas-ibu-hamil': [],
  'pendampingan-ibu-bayi': [],
  'kesehatan-masyarakat': []
};
```

Tambahkan objek berikutnya di dalam daftar untuk menampilkan lebih banyak foto. Gunakan foto yang boleh dipublikasikan. Galeri kosong menampilkan pemberitahuan; foto yang gagal dimuat menampilkan pesan. Klik foto untuk membuka ukuran aslinya, lalu gunakan tombol Back browser untuk kembali. Tidak ada fitur upload atau server yang diperlukan.

Salinan mandiri dari portofolio utama. Buka `index.html` di browser; tidak memerlukan instalasi atau build. Folder ini dapat disalin dan dihosting secara terpisah.

## Personalisasi

- Ganti `[Nama Bidan]`, kualifikasi, pendidikan, domisili, dan periode di `index.html`.
- Sesuaikan kompetensi dan pengalaman dengan data nyata; hapus label contoh setelah dilengkapi.
- Ganti tempat foto dengan foto yang telah mendapat izin, memakai ukuran atau aspect-ratio yang tetap.
- Tambahkan email dan WhatsApp yang benar sebelum mengubahnya menjadi tautan kontak.
- Tambahkan CV serta sertifikat milik pemilik profil jika tersedia.

`style.css` disalin dari proyek asli; penyesuaian khusus terdapat di `bidan.css`. JavaScript menangani tema, menu seluler, dan tahun footer. Preferensi tema disimpan terpisah dari portofolio utama.

## Arah desain

Mengikuti referensi proyek asli: navigasi mengambang, judul serif, hero dua kolom, kartu pengalaman, dan timeline pendidikan. Aksen hijau digunakan untuk membedakan versi kebidanan. Foto tetap berupa placeholder yang jujur. Tidak memakai foto, CV, sertifikat, atau identitas pemilik proyek asli. Kartu profil statis menggantikan lanyard 3D karena aset lanyard lama memuat identitas yang berbeda.

Gerakan dibatasi pada interaksi; tidak ada animasi berulang. Tema terang dan gelap menggunakan hierarki yang sama. Kompetensi berupa daftar, pengalaman berupa kartu yang dapat dibuka, dan pendidikan berupa timeline agar setiap jenis isi mudah dipindai.
