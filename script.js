// ===== KONFIGURASI & STATE =====
const state = {
    bins: {
        input: { capacity: 10, current: 0, fill: 0 },
        plastic: { capacity: 20, current: 0, fill: 0 },
        bottle: { capacity: 20, current: 0, fill: 0 }
    },
    stats: {
        totalProcessed: 0,
        plasticCount: 0,
        bottleCount: 0,
        rejectedCount: 0
    },
    notifications: [],
    scene: null,
    camera: null,
    renderer: null,
    objects: {},
    animationQueue: []
};

// ===== INISIALISASI THREE.JS =====
function initScene() {
    const container = document.getElementById('scene-container');
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    state.scene = new THREE.Scene();
    state.scene.background = new THREE.Color(0xf0f0f0);

    // Camera
    state.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    state.camera.position.set(0, 15, 25);
    state.camera.lookAt(0, 0, 0);

    // Renderer
    state.renderer = new THREE.WebGLRenderer({ antialias: true });
    state.renderer.setSize(width, height);
    state.renderer.shadowMap.enabled = true;
    container.appendChild(state.renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    state.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 20, 10);
    directionalLight.castShadow = true;
    state.scene.add(directionalLight);

    // Ground
    const groundGeometry = new THREE.PlaneGeometry(50, 50);
    const groundMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    state.scene.add(ground);

    // Create bins
    createBins();

    // Add grid helper
    const gridHelper = new THREE.GridHelper(50, 50, 0x888888, 0xdddddd);
    state.scene.add(gridHelper);

    // Mouse controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    container.addEventListener('mousedown', (e) => {
        isDragging = true;
        previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    container.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const deltaX = e.clientX - previousMousePosition.x;
            const deltaY = e.clientY - previousMousePosition.y;

            state.camera.position.x += deltaX * 0.05;
            state.camera.position.y -= deltaY * 0.05;
            state.camera.lookAt(0, 2, 0);

            previousMousePosition = { x: e.clientX, y: e.clientY };
        }
    });

    container.addEventListener('mouseup', () => {
        isDragging = false;
    });

    container.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY * 0.01;
        state.camera.position.z += delta;
        state.camera.position.z = Math.max(10, Math.min(50, state.camera.position.z));
    });

    // Start animation loop
    animate();
}

// ===== PEMBUATAN TONG SAMPAH 3D =====
function createBins() {
    // Tong 1 - Input (atas tengah)
    const bin1 = createBin(0x2196F3, 'INPUT');
    bin1.position.set(0, 5, 0);
    state.objects.bin1 = bin1;
    state.scene.add(bin1);

    // Tong 2 - Plastik (kiri bawah)
    const bin2 = createBin(0x4CAF50, 'PLASTIK');
    bin2.position.set(-6, 0, 3);
    state.objects.bin2 = bin2;
    state.scene.add(bin2);

    // Tong 3 - Botol (kanan bawah)
    const bin3 = createBin(0xFF9800, 'BOTOL');
    bin3.position.set(6, 0, 3);
    state.objects.bin3 = bin3;
    state.scene.add(bin3);

    // Pipa/jalur dari bin1 ke bin2
    createPipe(-3, 2.5, 1.5, 0x888888);
    
    // Pipa/jalur dari bin1 ke bin3
    createPipe(3, 2.5, 1.5, 0x888888);

    // Label sistem
    createSystemLabel();
}

function createBin(color, label) {
    const group = new THREE.Group();

    // Body tong
    const bodyGeometry = new THREE.CylinderGeometry(1.5, 1.5, 3, 32);
    const bodyMaterial = new THREE.MeshPhongMaterial({ 
        color: color,
        transparent: true,
        opacity: 0.8
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.castShadow = true;
    group.add(body);

    // Tutup tong
    const lidGeometry = new THREE.CylinderGeometry(1.6, 1.6, 0.2, 32);
    const lidMaterial = new THREE.MeshPhongMaterial({ color: 0x333333 });
    const lid = new THREE.Mesh(lidGeometry, lidMaterial);
    lid.position.y = 1.6;
    group.add(lid);

    // Fill indicator (level isi)
    const fillGeometry = new THREE.CylinderGeometry(1.4, 1.4, 2.8, 32);
    const fillMaterial = new THREE.MeshPhongMaterial({ 
        color: color,
        transparent: true,
        opacity: 0.3
    });
    const fill = new THREE.Mesh(fillGeometry, fillMaterial);
    fill.position.y = -1.4;
    fill.scale.y = 0;
    group.userData.fill = fill;
    group.add(fill);

    // Label text (simulated with plane)
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#333333';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(label, 128, 80);

    const texture = new THREE.CanvasTexture(canvas);
    const labelGeometry = new THREE.PlaneGeometry(2, 1);
    const labelMaterial = new THREE.MeshBasicMaterial({ map: texture });
    const labelMesh = new THREE.Mesh(labelGeometry, labelMaterial);
    labelMesh.position.set(0, 2.5, 0);
    group.add(labelMesh);

    return group;
}

function createPipe(x, y, z, color) {
    const pipeGeometry = new THREE.CylinderGeometry(0.2, 0.2, 5, 16);
    const pipeMaterial = new THREE.MeshPhongMaterial({ color: color });
    const pipe = new THREE.Mesh(pipeGeometry, pipeMaterial);
    pipe.position.set(x, y, z);
    pipe.rotation.z = Math.PI / 4;
    state.scene.add(pipe);
}

function createSystemLabel() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#667eea';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('SISTEM PEMILAHAN OTOMATIS', 256, 70);

    const texture = new THREE.CanvasTexture(canvas);
    const geometry = new THREE.PlaneGeometry(10, 2.5);
    const material = new THREE.MeshBasicMaterial({ map: texture });
    const label = new THREE.Mesh(geometry, material);
    label.position.set(0, 10, -5);
    state.scene.add(label);
}

// ===== ANIMASI SAMPAH =====
function animateTrash(type) {
    const trashGeometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    let trashColor;
    
    switch(type) {
        case 'plastic':
            trashColor = 0x00ff00;
            break;
        case 'bottle':
        case 'bottle-with-water':
            trashColor = 0x00bfff;
            break;
        default:
            trashColor = 0xff0000;
    }
    
    const trashMaterial = new THREE.MeshPhongMaterial({ color: trashColor });
    const trash = new THREE.Mesh(trashGeometry, trashMaterial);
    trash.position.set(0, 7, 0);
    state.scene.add(trash);

    let step = 0;
    const duration = 100;

    function animateStep() {
        step++;
        const progress = step / duration;

        if (progress < 0.3) {
            // Fase 1: Masuk ke tong input
            trash.position.y = 7 - (progress / 0.3) * 2;
        } else if (progress < 0.5) {
            // Fase 2: Proses analisis (berputar)
            trash.rotation.y += 0.1;
        } else if (progress < 1) {
            // Fase 3: Pindah ke tong tujuan
            const targetX = type === 'plastic' || type === 'wrong-item' ? -6 : 6;
            const targetY = type === 'wrong-item' ? 7 : 1;
            const lerpProgress = (progress - 0.5) / 0.5;
            
            trash.position.x = THREE.MathUtils.lerp(0, targetX, lerpProgress);
            trash.position.y = THREE.MathUtils.lerp(5, targetY, lerpProgress);
            trash.position.z = THREE.MathUtils.lerp(0, 3, lerpProgress);
        } else {
            // Selesai
            state.scene.remove(trash);
            return;
        }

        requestAnimationFrame(animateStep);
    }

    animateStep();
}

// ===== UPDATE TAMPILAN BIN =====
function updateBinDisplay(binId, percentage) {
    const fillElement = document.getElementById(`${binId}-fill`);
    const statusElement = document.getElementById(`${binId}-status`);
    
    fillElement.style.width = percentage + '%';
    statusElement.textContent = Math.round(percentage) + '%';
    
    fillElement.classList.remove('warning', 'danger');
    if (percentage >= 80) {
        fillElement.classList.add('danger');
    } else if (percentage >= 60) {
        fillElement.classList.add('warning');
    }

    // Update 3D fill level
    const binKey = binId === 'bin1' ? 'bin1' : binId === 'bin2' ? 'bin2' : 'bin3';
    if (state.objects[binKey]) {
        const fill = state.objects[binKey].userData.fill;
        fill.scale.y = percentage / 100;
        fill.position.y = -1.4 + (percentage / 100) * 1.4;
    }
}

// ===== SISTEM NOTIFIKASI =====
function addNotification(message, type = 'info') {
    const panel = document.getElementById('notification-panel');
    const noNotif = panel.querySelector('.no-notif');
    if (noNotif) noNotif.remove();

    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    notif.innerHTML = `
        <strong>${new Date().toLocaleTimeString()}</strong><br>
        ${message}
    `;
    panel.insertBefore(notif, panel.firstChild);

    state.notifications.push({ message, type, time: new Date() });

    // Auto scroll
    panel.scrollTop = 0;
}

// ===== LOGIKA PEMILAHAN SAMPAH =====
function processTrash(type) {
    // Validasi input
    if (!type) {
        addNotification('⚠️ Silakan pilih jenis sampah terlebih dahulu', 'warning');
        return;
    }

    // Sensor kamera & material aktif
    addNotification('📷 Kamera mendeteksi sampah...', 'info');
    addNotification('🔍 Sensor material menganalisis...', 'info');

    setTimeout(() => {
        switch(type) {
            case 'plastic':
                addNotification('✅ Terdeteksi: Plastik Kemasan', 'success');
                addNotification('➡️ Memindahkan ke Tong 2 (Plastik)', 'success');
                state.bins.plastic.current++;
                state.bins.plastic.fill = (state.bins.plastic.current / state.bins.plastic.capacity) * 100;
                state.stats.plasticCount++;
                state.stats.totalProcessed++;
                updateBinDisplay('bin2', state.bins.plastic.fill);
                animateTrash('plastic');
                checkBinFull('plastic');
                break;

            case 'bottle':
                addNotification('✅ Terdeteksi: Botol Plastik (Bersih)', 'success');
                addNotification('➡️ Memindahkan ke Tong 3 (Botol)', 'success');
                state.bins.bottle.current++;
                state.bins.bottle.fill = (state.bins.bottle.current / state.bins.bottle.capacity) * 100;
                state.stats.bottleCount++;
                state.stats.totalProcessed++;
                updateBinDisplay('bin3', state.bins.bottle.fill);
                animateTrash('bottle');
                checkBinFull('bottle');
                break;

            case 'bottle-with-water':
                addNotification('⚠️ PERINGATAN: Botol masih berisi air!', 'warning');
                addNotification('❌ Sampah dikembalikan - Kosongkan botol terlebih dahulu', 'error');
                state.stats.rejectedCount++;
                animateTrash('wrong-item');
                break;

            case 'wrong-item':
                addNotification('❌ Sampah organik terdeteksi!', 'error');
                addNotification('🔄 Sampah dikembalikan - Gunakan tempat sampah organik', 'error');
                state.stats.rejectedCount++;
                animateTrash('wrong-item');
                break;
        }

        updateStats();
    }, 1000);
}

function checkBinFull(binType) {
    const bin = state.bins[binType];
    if (bin.fill >= 80) {
        const binName = binType === 'plastic' ? 'Tong 2 (Plastik)' : 'Tong 3 (Botol)';
        addNotification(`🚨 PERINGATAN: ${binName} hampir penuh (${Math.round(bin.fill)}%)`, 'warning');
        addNotification(`📱 Notifikasi dikirim ke petugas kebersihan`, 'warning');
        
        // Simulasi push notification
        if (Notification.permission === 'granted') {
            new Notification('Sistem Pemilahan Sampah', {
                body: `${binName} sudah ${Math.round(bin.fill)}% penuh. Segera kosongkan!`,
                icon: '🗑️'
            });
        }
    }
}

// ===== UPDATE STATISTIK =====
function updateStats() {
    document.getElementById('total-processed').textContent = state.stats.totalProcessed;
    document.getElementById('plastic-count').textContent = state.stats.plasticCount;
    document.getElementById('bottle-count').textContent = state.stats.bottleCount;
    document.getElementById('rejected-count').textContent = state.stats.rejectedCount;
}

// ===== EVENT LISTENERS =====
document.getElementById('throw-trash').addEventListener('click', () => {
    const type = document.getElementById('trash-type').value;
    processTrash(type);
});

document.getElementById('clear-notif').addEventListener('click', () => {
    const panel = document.getElementById('notification-panel');
    panel.innerHTML = '<p class="no-notif">Belum ada notifikasi</p>';
    state.notifications = [];
});

document.getElementById('reset-bins').addEventListener('click', () => {
    if (confirm('Reset semua tong sampah?')) {
        state.bins.plastic.current = 0;
        state.bins.plastic.fill = 0;
        state.bins.bottle.current = 0;
        state.bins.bottle.fill = 0;
        
        updateBinDisplay('bin1', 0);
        updateBinDisplay('bin2', 0);
        updateBinDisplay('bin3', 0);
        
        addNotification('🔄 Semua tong telah dikosongkan', 'success');
    }
});

document.getElementById('toggle-camera').addEventListener('click', () => {
    // Toggle camera view
    const currentZ = state.camera.position.z;
    if (currentZ < 30) {
        state.camera.position.set(0, 20, 35);
    } else {
        state.camera.position.set(0, 10, 20);
    }
    state.camera.lookAt(0, 2, 0);
});

// ===== ANIMATION LOOP =====
function animate() {
    requestAnimationFrame(animate);
    state.renderer.render(state.scene, state.camera);
}

// ===== WINDOW RESIZE =====
window.addEventListener('resize', () => {
    const container = document.getElementById('scene-container');
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    state.camera.aspect = width / height;
    state.camera.updateProjectionMatrix();
    state.renderer.setSize(width, height);
});

// ===== REQUEST NOTIFICATION PERMISSION =====
if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
}

// ===== INISIALISASI =====
window.addEventListener('load', () => {
    initScene();
    addNotification('🚀 Sistem pemilahan sampah aktif', 'success');
    addNotification('📡 Semua sensor terhubung', 'success');
});
