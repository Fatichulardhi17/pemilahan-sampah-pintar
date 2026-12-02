# 📱 Dokumentasi Sistem Pemilahan Sampah Pintar

## 🎯 Ringkasan Proyek

Sistem pemilahan sampah otomatis dengan visualisasi 3D yang mensimulasikan:
- Deteksi material menggunakan sensor
- Klasifikasi sampah menggunakan kamera
- Pemilahan otomatis ke tong yang sesuai
- Notifikasi real-time ke petugas
- Validasi kondisi sampah (contoh: botol harus kosong)

## 🏗️ Arsitektur Sistem

```
┌─────────────────┐
│   Tong Input    │  ← Sampah masuk
└────────┬────────┘
         │
    ┌────▼─────┐
    │  Sensor  │
    │  Kamera  │  ← Deteksi & Analisis
    └────┬─────┘
         │
    ┌────▼──────────────┐
    │  Logika AI       │
    │  Klasifikasi     │
    └─┬─────────────┬──┘
      │             │
┌─────▼──────┐  ┌──▼──────────┐
│Tong Plastik│  │Tong Botol   │
└────────────┘  └─────────────┘
      │             │
      └──────┬──────┘
             │
      ┌──────▼─────────┐
      │   Notifikasi   │
      │  ke Petugas    │
      └────────────────┘
```

## 🛠️ Teknologi yang Digunakan

### Frontend
- **HTML5**: Struktur aplikasi
- **CSS3**: Styling & animasi
- **JavaScript (ES6+)**: Logika aplikasi

### 3D Visualization
- **Three.js**: Rendering 3D scene
- WebGL: Hardware acceleration

### Features
- Real-time 3D rendering
- Interactive camera controls
- Push notifications API
- Responsive design

## 📋 Fitur Lengkap

### ✅ Sudah Terimplementasi

1. **Visualisasi 3D**
   - 3 tong sampah dengan label
   - Sistem pipa/jalur distribusi
   - Animasi pergerakan sampah
   - Camera controls (drag & zoom)
   - Lighting & shadows

2. **Sistem Deteksi**
   - Sensor kamera (simulasi)
   - Sensor material (simulasi)
   - Klasifikasi otomatis:
     * Plastik kemasan
     * Botol plastik
     * Validasi kondisi (air dalam botol)
     * Deteksi sampah salah kategori

3. **Notifikasi Real-time**
   - Panel notifikasi interaktif
   - Kategori: Info, Success, Warning, Error
   - Timestamp pada setiap notifikasi
   - Browser push notifications
   - Auto-scroll pada notifikasi baru

4. **Monitoring & Status**
   - Level isi setiap tong (progress bar)
   - Indikator visual (hijau/kuning/merah)
   - Peringatan otomatis saat hampir penuh (>80%)
   - 3D fill level visualization

5. **Statistik**
   - Total sampah diproses
   - Jumlah plastik terkumpul
   - Jumlah botol terkumpul
   - Jumlah sampah dikembalikan

6. **Panduan Pengguna**
   - Instruksi pembuangan yang benar
   - Pesan error yang informatif
   - Guidelines pada panel kontrol

7. **Kontrol Sistem**
   - Simulasi buang sampah
   - Reset semua tong
   - Toggle camera view
   - Clear notifikasi

## 🎮 Cara Menggunakan

### 1. Instalasi
Tidak perlu instalasi khusus. Cukup buka `index.html` di browser modern.

### 2. Menjalankan Simulasi

#### a. Buang Sampah Normal
1. Pilih jenis sampah dari dropdown:
   - Plastik Kemasan → Masuk Tong 2
   - Botol Plastik → Masuk Tong 3
2. Klik tombol "Buang Sampah"
3. Perhatikan animasi 3D dan notifikasi

#### b. Test Validasi
1. Pilih "Botol Berisi Air ⚠️"
2. Sistem akan menolak dan mengembalikan
3. Notifikasi error akan muncul

#### c. Test Sampah Salah
1. Pilih "Sampah Organik (Salah)"
2. Sistem mendeteksi kesalahan
3. Sampah dikembalikan dengan pesan error

### 3. Kontrol Kamera 3D
- **Drag mouse**: Rotasi view
- **Scroll wheel**: Zoom in/out
- **Toggle Camera View**: Ganti sudut pandang

### 4. Monitoring
- Lihat progress bar untuk level isi tong
- Perhatikan notifikasi real-time
- Cek statistik di bagian bawah

## 🔔 Sistem Notifikasi

### Jenis Notifikasi

| Tipe | Warna | Fungsi |
|------|-------|--------|
| Info | Biru | Status proses umum |
| Success | Hijau | Pemilahan berhasil |
| Warning | Orange | Tong hampir penuh (60-79%) |
| Error | Merah | Sampah ditolak/kesalahan |

### Trigger Notifikasi

1. **Proses Normal**
   - "📷 Kamera mendeteksi sampah..."
   - "🔍 Sensor material menganalisis..."
   - "✅ Terdeteksi: [jenis]"
   - "➡️ Memindahkan ke Tong [n]"

2. **Peringatan Penuh**
   - Tong ≥60%: Warning kuning
   - Tong ≥80%: Danger merah + push notification

3. **Penolakan**
   - "⚠️ PERINGATAN: Botol masih berisi air!"
   - "❌ Sampah dikembalikan"

## 📊 Logika Sistem

### Alur Pemilahan

```javascript
Sampah Masuk
    ↓
Sensor Kamera ON
    ↓
Sensor Material ON
    ↓
Analisis (1 detik)
    ↓
┌───────────────────┐
│  Klasifikasi AI   │
└────┬──────────────┘
     │
     ├─→ Plastik? → Tong 2
     ├─→ Botol Bersih? → Tong 3
     ├─→ Botol + Air? → Tolak
     └─→ Lainnya? → Tolak
```

### Validasi Rules

```javascript
if (botol && ada_air) {
    return TOLAK("Kosongkan air dulu");
}

if (!plastik && !botol) {
    return TOLAK("Gunakan tempat sampah lain");
}

if (tong.fill >= 80) {
    sendNotification("HAMPIR PENUH");
}
```

## 🎨 Kustomisasi

### Mengubah Kapasitas Tong

Edit di `script.js`:
```javascript
const state = {
    bins: {
        input: { capacity: 10, current: 0, fill: 0 },
        plastic: { capacity: 20, current: 0, fill: 0 },  // ← ubah ini
        bottle: { capacity: 20, current: 0, fill: 0 }    // ← ubah ini
    }
}
```

### Mengubah Threshold Peringatan

Edit di `script.js`:
```javascript
function checkBinFull(binType) {
    const bin = state.bins[binType];
    if (bin.fill >= 80) {  // ← ubah nilai 80 (dalam %)
        // ... notifikasi
    }
}
```

### Mengubah Warna Tong

Edit di `script.js`:
```javascript
// Tong 1 - Input
const bin1 = createBin(0x2196F3, 'INPUT');  // ← hex color

// Tong 2 - Plastik  
const bin2 = createBin(0x4CAF50, 'PLASTIK');  // ← hex color

// Tong 3 - Botol
const bin3 = createBin(0xFF9800, 'BOTOL');  // ← hex color
```

### Menambah Jenis Sampah Baru

1. Tambah option di `index.html`:
```html
<option value="kaca">Botol Kaca</option>
```

2. Tambah case di `script.js`:
```javascript
case 'kaca':
    addNotification('✅ Terdeteksi: Botol Kaca', 'success');
    // ... logika lainnya
    break;
```

## 🔧 Troubleshooting

### Masalah: Visualisasi 3D tidak muncul

**Solusi:**
1. Pastikan browser mendukung WebGL
2. Cek koneksi internet (Three.js load dari CDN)
3. Buka console browser (F12) untuk cek error
4. Pastikan menggunakan browser modern (Chrome, Firefox, Edge)

### Masalah: Notifikasi push tidak muncul

**Solusi:**
1. Izinkan notifikasi di browser settings
2. Cek permission saat page load
3. Pastikan tidak dalam mode incognito/private

### Masalah: Animasi patah-patah

**Solusi:**
1. Kurangi kompleksitas 3D scene
2. Tutup tab/aplikasi lain yang berat
3. Update driver GPU

## 📈 Pengembangan Selanjutnya

### Fase 1: Enhancement Visual
- [ ] Model 3D lebih detail (GLB/GLTF)
- [ ] Texture realistic untuk tong
- [ ] Particle effects untuk sampah
- [ ] Lighting yang lebih baik

### Fase 2: AI & IoT Integration
- [ ] Integrasi TensorFlow.js untuk image recognition
- [ ] Koneksi ke hardware sensor real (Arduino/ESP32)
- [ ] Database untuk logging
- [ ] API backend untuk notifikasi

### Fase 3: Mobile App
- [ ] Progressive Web App (PWA)
- [ ] React Native mobile app
- [ ] Push notification ke smartphone
- [ ] Dashboard monitoring untuk petugas

### Fase 4: Advanced Features
- [ ] Multi-bahasa (i18n)
- [ ] Voice guidance
- [ ] QR code untuk tracking
- [ ] Reward system untuk user
- [ ] Leaderboard pembuangan terbanyak

## 🧪 Testing

### Manual Testing Checklist

- [ ] Buang plastik → masuk tong 2
- [ ] Buang botol bersih → masuk tong 3
- [ ] Buang botol berisi air → ditolak
- [ ] Buang sampah salah → ditolak
- [ ] Tong penuh 80% → notifikasi muncul
- [ ] Reset tong → semua kembali 0%
- [ ] Camera drag → view berubah
- [ ] Camera zoom → zoom in/out
- [ ] Clear notif → panel bersih
- [ ] Browser notification → pop up muncul

## 💡 Tips Presentasi

1. **Demo Flow yang Baik:**
   - Mulai dari buang sampah benar
   - Tunjukkan animasi 3D
   - Demo validasi (botol berisi air)
   - Tunjukkan notifikasi penuh
   - Explain sensor yang bekerja

2. **Poin Presentasi:**
   - Hemat biaya (visualisasi vs prototype)
   - Scalable untuk pengembangan
   - User-friendly interface
   - Real-time monitoring
   - Eco-friendly solution

3. **Potensi Implementasi Real:**
   - Smart city integration
   - Campus/office building
   - Public facilities
   - Waste management system

## 📞 Support & Contact

Untuk pertanyaan atau pengembangan lebih lanjut:
- Email: [email anda]
- GitHub: [repository link]
- Documentation: Lihat file ini

## 📄 Lisensi

Proyek ini dibuat untuk keperluan edukasi dan presentasi.
Silakan dikembangkan sesuai kebutuhan.

---

**Dibuat dengan ❤️ untuk masa depan yang lebih bersih**

Versi: 1.0.0
Terakhir update: 2 Desember 2026
