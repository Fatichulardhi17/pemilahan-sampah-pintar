# ✅ Testing Checklist - Sistem Pemilahan Sampah Pintar

## 🧪 Pre-Presentation Testing

### Hardware & Environment
- [ ] Browser modern terbuka (Chrome/Firefox/Edge)
- [ ] Internet connection aktif (untuk load Three.js)
- [ ] Screen resolution cukup besar (min 1280x720)
- [ ] Audio/speakers jika ada sound effect (future)
- [ ] Proyektor/screen sharing berfungsi

---

## 🎯 Functional Testing

### Test Case 1: Plastic Sorting ✅
**Objective:** Pastikan plastik masuk ke Tong 2

**Steps:**
1. [ ] Pilih dropdown: "Plastik Kemasan"
2. [ ] Klik tombol "Buang Sampah"
3. [ ] Tunggu animasi selesai (~3 detik)

**Expected Results:**
- [ ] Notifikasi "📷 Kamera mendeteksi sampah..." muncul
- [ ] Notifikasi "✅ Terdeteksi: Plastik Kemasan" muncul
- [ ] Animasi 3D: Kubus hijau jatuh → rotate → pindah ke kiri
- [ ] Progress bar "Tong 2 (Plastik)" bertambah
- [ ] 3D fill level tong hijau naik
- [ ] Stats "Plastik Terkumpul" +1
- [ ] Stats "Total Sampah Diproses" +1

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 2: Bottle Sorting ✅
**Objective:** Pastikan botol masuk ke Tong 3

**Steps:**
1. [ ] Pilih dropdown: "Botol Plastik"
2. [ ] Klik tombol "Buang Sampah"
3. [ ] Tunggu animasi selesai

**Expected Results:**
- [ ] Notifikasi deteksi muncul
- [ ] Notifikasi "✅ Terdeteksi: Botol Plastik (Bersih)" muncul
- [ ] Animasi: Kubus biru jatuh → rotate → pindah ke kanan
- [ ] Progress bar "Tong 3 (Botol)" bertambah
- [ ] 3D fill level tong orange naik
- [ ] Stats "Botol Terkumpul" +1
- [ ] Stats "Total Sampah Diproses" +1

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 3: Bottle with Water Validation ⚠️
**Objective:** Validasi tolak botol berisi air

**Steps:**
1. [ ] Pilih dropdown: "Botol Berisi Air ⚠️"
2. [ ] Klik tombol "Buang Sampah"
3. [ ] Perhatikan response

**Expected Results:**
- [ ] Notifikasi "⚠️ PERINGATAN: Botol masih berisi air!" (warning, orange)
- [ ] Notifikasi "❌ Sampah dikembalikan..." (error, merah)
- [ ] Animasi: Sampah kembali ke atas (rejected)
- [ ] Progress bar TIDAK bertambah
- [ ] Stats "Sampah Dikembalikan" +1
- [ ] Stats "Botol Terkumpul" TIDAK +1

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 4: Wrong Item Rejection ❌
**Objective:** Tolak sampah organik/salah kategori

**Steps:**
1. [ ] Pilih dropdown: "Sampah Organik (Salah)"
2. [ ] Klik tombol "Buang Sampah"
3. [ ] Perhatikan response

**Expected Results:**
- [ ] Notifikasi "❌ Sampah organik terdeteksi!" (error)
- [ ] Notifikasi suruh ke tempat sampah lain (error)
- [ ] Animasi rejection
- [ ] Progress bar TIDAK bertambah
- [ ] Stats "Sampah Dikembalikan" +1

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 5: Full Bin Alert 🚨
**Objective:** Trigger warning saat tong hampir penuh

**Steps:**
1. [ ] Buang 12-16 sampah plastik (hingga >60%)
2. [ ] Perhatikan progress bar berubah warna
3. [ ] Lanjut hingga 80%+

**Expected Results:**
- [ ] Progress bar 60-79%: Warna kuning (warning class)
- [ ] Progress bar 80%+: Warna merah (danger class)
- [ ] Notifikasi "🚨 PERINGATAN: Tong ... hampir penuh"
- [ ] Notifikasi "📱 Notifikasi dikirim ke petugas"
- [ ] Browser push notification muncul (jika diizinkan)

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 6: Statistics Update 📊
**Objective:** Pastikan stats update real-time

**Steps:**
1. [ ] Note angka awal semua stats
2. [ ] Buang 3 plastik, 2 botol, 1 botol berisi air
3. [ ] Check angka akhir

**Expected Results:**
- [ ] Total Processed: +6
- [ ] Plastik Count: +3
- [ ] Botol Count: +2
- [ ] Rejected Count: +1
- [ ] Semua update real-time tanpa delay

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 7: Reset Bins 🔄
**Objective:** Reset semua tong ke 0

**Steps:**
1. [ ] Isi beberapa tong dengan sampah
2. [ ] Klik tombol "Reset Semua Tong"
3. [ ] Confirm dialog
4. [ ] Perhatikan hasil

**Expected Results:**
- [ ] Confirmation dialog muncul
- [ ] Semua progress bar kembali 0%
- [ ] 3D fill level kembali kosong
- [ ] Notifikasi "🔄 Semua tong telah dikosongkan" (success)
- [ ] Stats level TIDAK reset (hanya level tong)

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 8: Clear Notifications 🧹
**Objective:** Hapus panel notifikasi

**Steps:**
1. [ ] Pastikan ada beberapa notifikasi
2. [ ] Klik "Hapus Notifikasi"
3. [ ] Check panel

**Expected Results:**
- [ ] Semua notifikasi hilang
- [ ] Text "Belum ada notifikasi" muncul
- [ ] Instant, no delay

**Status:** ☐ Pass / ☐ Fail

---

## 🎨 Visual & UI Testing

### Test Case 9: 3D Scene Rendering 🎬
**Objective:** Pastikan 3D scene render dengan baik

**Steps:**
1. [ ] Buka aplikasi
2. [ ] Perhatikan 3D scene

**Expected Results:**
- [ ] 3 tong tampil (biru atas, hijau kiri, orange kanan)
- [ ] Ground plane tampil (abu-abu)
- [ ] Grid helper tampil
- [ ] Lighting & shadows aktif
- [ ] Pipa/jalur tampil
- [ ] Label "SISTEM PEMILAHAN OTOMATIS" tampil di belakang
- [ ] No black screen / blank canvas

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 10: Camera Controls 📷
**Objective:** Test interaktivitas kamera

**Steps:**
1. [ ] Drag mouse di canvas 3D
2. [ ] Scroll wheel di canvas
3. [ ] Klik "Toggle Kamera View"

**Expected Results:**
- [ ] Drag → View berputar/bergerak
- [ ] Scroll up → Zoom in (lebih dekat)
- [ ] Scroll down → Zoom out (lebih jauh)
- [ ] Toggle → Sudut pandang berubah
- [ ] Smooth transitions, no jerky movement

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 11: Responsive Layout 📱
**Objective:** Test di berbagai ukuran layar

**Steps:**
1. [ ] Resize browser window
2. [ ] Test di desktop (1920x1080)
3. [ ] Test di tablet size (768x1024)
4. [ ] Test di mobile size (375x667)

**Expected Results:**
- [ ] Desktop: 2 kolom (panel kiri + canvas kanan)
- [ ] Tablet/Mobile: 1 kolom (stack vertical)
- [ ] No horizontal scrollbar
- [ ] Semua text readable
- [ ] Buttons accessible

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 12: Animations Smoothness 🎭
**Objective:** Pastikan animasi smooth

**Steps:**
1. [ ] Buang beberapa sampah berturut-turut
2. [ ] Perhatikan animasi

**Expected Results:**
- [ ] 60 FPS (atau mendekati)
- [ ] No lag saat animasi
- [ ] Smooth transitions
- [ ] No screen tearing
- [ ] Progress bar fill smooth

**Status:** ☐ Pass / ☐ Fail

---

## 🔔 Notification System Testing

### Test Case 13: Notification Types 📬
**Objective:** Test semua tipe notifikasi

**Steps:**
1. [ ] Trigger notifikasi Info (proses normal)
2. [ ] Trigger notifikasi Success (berhasil)
3. [ ] Trigger notifikasi Warning (60-79% full)
4. [ ] Trigger notifikasi Error (rejected)

**Expected Results:**
- [ ] Info: Border biru, background putih
- [ ] Success: Border hijau, background hijau muda
- [ ] Warning: Border orange, background orange muda
- [ ] Error: Border merah, background merah muda
- [ ] Semua ada timestamp
- [ ] Semua slide in dari kiri

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 14: Push Notifications 🔔
**Objective:** Test browser push notification

**Steps:**
1. [ ] Allow notification permission saat page load
2. [ ] Isi tong hingga 80%+
3. [ ] Perhatikan notification

**Expected Results:**
- [ ] Browser popup permission muncul
- [ ] Saat 80%+: Native OS notification muncul
- [ ] Notification berisi nama tong & persentase
- [ ] Icon 🗑️ tampil

**Status:** ☐ Pass / ☐ Fail

---

## ⚡ Performance Testing

### Test Case 15: Load Time ⏱️
**Objective:** Measure page load performance

**Steps:**
1. [ ] Reload page (Ctrl+F5)
2. [ ] Measure time hingga 3D scene muncul
3. [ ] Check browser DevTools Performance

**Expected Results:**
- [ ] Page load < 3 detik (dengan internet cepat)
- [ ] Three.js load < 2 detik
- [ ] 3D scene init < 1 detik
- [ ] No console errors

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 16: Memory Usage 💾
**Objective:** Check memory leaks

**Steps:**
1. [ ] Buka DevTools → Memory/Performance tab
2. [ ] Record
3. [ ] Buang 50+ sampah
4. [ ] Stop recording

**Expected Results:**
- [ ] Memory usage stable (no continuous growth)
- [ ] No major memory leaks
- [ ] FPS stable 60fps
- [ ] CPU usage reasonable (<50% on average)

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 17: Stress Test 💪
**Objective:** Test dengan banyak operasi

**Steps:**
1. [ ] Buang 100+ sampah secara cepat
2. [ ] Check performance & stability

**Expected Results:**
- [ ] Aplikasi tetap responsive
- [ ] No crash/freeze
- [ ] Animations tetap smooth
- [ ] Stats tetap akurat

**Status:** ☐ Pass / ☐ Fail

---

## 🐛 Error Handling Testing

### Test Case 18: Empty Selection ⚠️
**Objective:** Test tanpa pilih dropdown

**Steps:**
1. [ ] Jangan pilih jenis sampah (default "-- Pilih --")
2. [ ] Klik "Buang Sampah"

**Expected Results:**
- [ ] Notifikasi warning muncul
- [ ] Text: "Silakan pilih jenis sampah terlebih dahulu"
- [ ] No crash
- [ ] No console error

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 19: Offline Mode 🌐
**Objective:** Test saat offline (after first load)

**Steps:**
1. [ ] Load page (Three.js sudah cached)
2. [ ] Disconnect internet
3. [ ] Reload page

**Expected Results:**
- [ ] Page tetap load (dari cache)
- [ ] 3D scene tetap render
- [ ] Fungsi core tetap jalan
- [ ] Only CDN might fail on first offline load

**Status:** ☐ Pass / ☐ Fail

---

### Test Case 20: Browser Console Check 🔍
**Objective:** Pastikan no errors

**Steps:**
1. [ ] Buka DevTools (F12)
2. [ ] Check Console tab
3. [ ] Perform various actions

**Expected Results:**
- [ ] No red errors
- [ ] No warnings (or only minor ones)
- [ ] Clean console

**Status:** ☐ Pass / ☐ Fail

---

## 🎓 Presentation Scenario Testing

### Scenario A: Quick Demo (2 menit)
**Flow:**
1. [ ] Open aplikasi
2. [ ] Explain 3D scene (10 detik)
3. [ ] Demo plastik → Tong 2 (20 detik)
4. [ ] Demo botol → Tong 3 (20 detik)
5. [ ] Demo validasi botol berisi air → Tolak (30 detik)
6. [ ] Show statistik (10 detik)
7. [ ] Show notifikasi (10 detik)
8. [ ] Closing (20 detik)

**Status:** ☐ Pass / ☐ Fail

---

### Scenario B: Detailed Demo (5 menit)
**Flow:**
1. [ ] Introduction & problem statement (30 detik)
2. [ ] Show 3D visualization + control camera (30 detik)
3. [ ] Explain sensor system (30 detik)
4. [ ] Demo all trash types:
   - [ ] Plastik (30 detik)
   - [ ] Botol (30 detik)
   - [ ] Botol berisi air (30 detik)
   - [ ] Sampah salah (30 detik)
5. [ ] Demo full bin alert (40 detik)
6. [ ] Show statistics & monitoring (20 detik)
7. [ ] Explain guidelines (20 detik)
8. [ ] Q&A preparation (20 detik)

**Status:** ☐ Pass / ☐ Fail

---

### Scenario C: Full Presentation (10 menit)
**Flow:**
1. [ ] Introduction (1 min)
2. [ ] Problem & solution (1 min)
3. [ ] Architecture explanation (1 min)
4. [ ] Live demo all features (4 min)
5. [ ] Code walkthrough (optional) (2 min)
6. [ ] Future development (1 min)

**Status:** ☐ Pass / ☐ Fail

---

## 📋 Final Checklist Before Presentation

### Preparation
- [ ] File struktur lengkap & tersimpan dengan baik
- [ ] index.html bisa dibuka tanpa error
- [ ] Internet connection stable
- [ ] Browser updated ke versi terbaru
- [ ] Notification permission sudah diizinkan
- [ ] Screen/proyektor sudah ditest
- [ ] Backup plan siap (screenshot/video jika live demo fail)

### Confidence Check
- [ ] Sudah test run minimal 3x
- [ ] Familiar dengan semua fitur
- [ ] Bisa explain logika sistem
- [ ] Siap jawab pertanyaan teknis
- [ ] Timing presentasi sudah dipraktekkan

### Documentation Ready
- [ ] README.md (requirements asli)
- [ ] DOKUMENTASI.md (full docs)
- [ ] QUICK_START.md (quick guide)
- [ ] FITUR.md (feature list)
- [ ] STRUKTUR_PROYEK.md (structure)
- [ ] TESTING_CHECKLIST.md (this file)

---

## 🎯 Success Criteria

Proyek dianggap **PASS** jika:
- ✅ Minimal 18/20 test cases pass
- ✅ Semua fitur core berfungsi (sorting, validation, notification)
- ✅ No critical bugs
- ✅ Performance acceptable (smooth animations)
- ✅ Ready untuk presentasi

**Current Status:** ☐ PASS / ☐ NEEDS FIX

---

## 📝 Notes & Issues

**Issues Found:**
1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

**Fixed:**
1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

**Known Limitations:**
- Requires modern browser (WebGL support)
- Requires internet on first load (Three.js CDN)
- Simulation only (not connected to real hardware)

---

**Testing Completed By:** _______________
**Date:** _______________
**Result:** ☐ READY FOR PRESENTATION / ☐ NEEDS MORE WORK

---

**Good luck dengan presentasi! 🎉🚀**
