# 🚀 Quick Start Guide

## Langkah Cepat Menjalankan Aplikasi

### 1️⃣ Buka Aplikasi
Double-click file `index.html` atau drag ke browser

### 2️⃣ Izinkan Notifikasi (Optional)
Klik "Allow" saat browser meminta permission untuk notifikasi

### 3️⃣ Mulai Simulasi
1. Pilih jenis sampah dari dropdown
2. Klik tombol "Buang Sampah"
3. Lihat animasi 3D dan notifikasi

---

## 🎯 Skenario Demo

### Skenario 1: Pemilahan Normal ✅
```
1. Pilih: "Plastik Kemasan"
2. Klik: "Buang Sampah"
3. Hasil: Masuk Tong 2 (Plastik)
```

### Skenario 2: Validasi Botol ⚠️
```
1. Pilih: "Botol Berisi Air ⚠️"
2. Klik: "Buang Sampah"
3. Hasil: DITOLAK - Pesan error muncul
```

### Skenario 3: Sampah Salah ❌
```
1. Pilih: "Sampah Organik (Salah)"
2. Klik: "Buang Sampah"
3. Hasil: DITOLAK - Suruh ke tempat lain
```

### Skenario 4: Notifikasi Penuh 🔔
```
1. Buang 16+ sampah plastik
2. Tong mencapai 80%
3. Hasil: Notifikasi push + warning merah
```

---

## 🕹️ Kontrol Kamera 3D

| Aksi | Cara |
|------|------|
| Rotasi view | Drag dengan mouse |
| Zoom in/out | Scroll wheel |
| Ganti sudut | Klik "Toggle Kamera View" |

---

## 📊 Memahami Interface

### Panel Kiri
- **Simulasi**: Pilih dan buang sampah
- **Status Tong**: Progress bar level isi
- **Panduan**: Cara membuang yang benar
- **Notifikasi**: Log real-time
- **Kontrol**: Reset & toggle

### Area Tengah (3D)
- **Tong Biru (Atas)**: Input
- **Tong Hijau (Kiri)**: Plastik
- **Tong Orange (Kanan)**: Botol
- **Garis Abu**: Jalur distribusi

### Panel Bawah
- **Statistik**: 4 card dengan angka

---

## ⚡ Tips & Trik

1. **Untuk Presentasi:**
   - Zoom ke view terbaik sebelum demo
   - Clear notifikasi sebelum mulai
   - Siapkan skenario test yang menarik

2. **Troubleshooting Cepat:**
   - 3D tidak muncul? → Reload page (F5)
   - Animasi lag? → Tutup tab lain
   - Notifikasi tidak muncul? → Cek permission

3. **Eksperimen:**
   - Coba buang banyak sampah plastik untuk trigger warning
   - Mix berbagai jenis sampah
   - Lihat statistik bertambah

---

## 🎓 Untuk Presentasi Tugas

### Opening
"Selamat pagi/siang, saya akan mempresentasikan **Sistem Pemilahan Sampah Pintar** dengan visualisasi 3D"

### Demo Flow
1. Explain konsep & masalah
2. Tunjukkan interface
3. Demo pemilahan sukses (plastik/botol)
4. Demo validasi (botol berisi air → ditolak)
5. Demo notifikasi penuh
6. Explain sensor & teknologi

### Closing
"Ini adalah solusi hemat biaya untuk memvisualisasikan sistem sebelum membuat prototype fisik. Terima kasih."

---

## 📝 Checklist Presentasi

- [ ] Browser sudah dibuka
- [ ] Permission notifikasi sudah allow
- [ ] Sudah test run sekali
- [ ] Screen/proyektor sudah connect
- [ ] Internet connect (untuk load Three.js)
- [ ] Backup plan jika error

---

**Selamat mencoba! 🎉**
