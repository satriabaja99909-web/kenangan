// Password Rahasia
const CORRECT_PIN = "051224"; 
const MAX_LENGTH = 6;

// Elements
const passwordDisplay = document.getElementById('password-display');
const errorMessage = document.getElementById('error-message');
const loginPage = document.getElementById('login-page');
const letterContent = document.getElementById('letter-content');
const mainContent = document.getElementById('main-content');
const audioPlayer = document.getElementById('local-audio-player');
const fallingEmojiContainer = document.querySelector('.falling-emoji-container'); // Container emoji jatuh

// Daftar emoji lucu yang akan jatuh
const funnyEmojis = ['🤍', '💖', '✨', '⭐', '🌸', '🌷', '🌈', '🦋', '🍬', '🍓', '🐻', '😊', '🥰', '🎈', '🎁', '🍦', '💌', '💍', '💐', '🎀'];

// ===================================
// FUNGSI PIN PAD
// ===================================

function appendPassword(number) {
    if (passwordDisplay.value.length < MAX_LENGTH) {
        passwordDisplay.value += number;
        errorMessage.textContent = ''; // Clear error on new input
    }
}

function deletePassword() {
    passwordDisplay.value = passwordDisplay.value.slice(0, -1);
    errorMessage.textContent = '';
}

function checkPassword() {
    const enteredPin = passwordDisplay.value;

    if (enteredPin.length < MAX_LENGTH) {
        errorMessage.textContent = 'PIN kurang 6 digit, Sayang!';
        return;
    }

    if (enteredPin === CORRECT_PIN) {
        errorMessage.textContent = 'Berhasil! Tunggu sebentar...';
        playMusic();
        
        // Transisi ke halaman surat
        setTimeout(() => {
            loginPage.style.display = 'none';
            letterContent.style.display = 'flex';
            startFallingEmojis(); // Mulai efek emoji jatuh
        }, 1500); // Delay 1.5 detik
        
    } else {
        errorMessage.textContent = 'PIN salah! Coba lagi ya...💔';
        passwordDisplay.value = ''; // Reset PIN
    }
}

// ===================================
// FUNGSI NAVIGASI
// ===================================

function goToGallery() {
    // Transisi dari surat ke galeri
    letterContent.style.display = 'none';
    mainContent.style.display = 'flex';
    
    // Pastikan musik tetap berjalan di galeri
    playMusic(); 
}

// ===================================
// FUNGSI AUDIO
// ===================================

function playMusic() {
    if (audioPlayer) {
        audioPlayer.loop = true;
        const playPromise = audioPlayer.play();
        if (playPromise !== undefined) {
            playPromise.then(_ => {
                // Autoplay berhasil
            }).catch(error => {
                console.log("Autoplay blocked, waiting for user interaction.");
            });
        }
    }
}

// ===================================
// FUNGSI EMOTICON JATUH
// ===================================
function createFallingEmoji() {
    if (!fallingEmojiContainer) return;

    const emojiElement = document.createElement('span');
    // PERBAIKAN: Memastikan class falling-emoji-item terpasang agar styling dari CSS bekerja
    emojiElement.classList.add('falling-emoji-item'); 
    
    // Pilih emoji acak
    const emoji = funnyEmojis[Math.floor(Math.random() * funnyEmojis.length)];
    emojiElement.textContent = emoji;

    // Atur posisi awal horizontal acak (0% - 100% lebar layar)
    const startLeft = Math.random() * 100;
    emojiElement.style.left = `${startLeft}vw`;

    // Ukuran emoji acak
    const size = Math.random() * (2.5 - 1) + 1; // Ukuran antara 1em dan 2.5em
    emojiElement.style.fontSize = `${size}em`;

    // Durasi animasi acak (lebih cepat atau lebih lambat)
    const duration = Math.random() * (15 - 8) + 8; // Durasi antara 8s dan 15s
    emojiElement.style.animationDuration = `${duration}s`;

    // Delay animasi acak (untuk membuat efek tidak seragam)
    const delay = Math.random() * 5; // Delay hingga 5s
    emojiElement.style.animationDelay = `${delay}s`;

    // Arah animasi acak (jatuh ke bawah atau muncul dari bawah)
    const animationType = Math.floor(Math.random() * 2); 
    if (animationType === 0) {
        emojiElement.style.animationName = 'fallAndRotate';
        emojiElement.style.top = '-50px'; // Mulai dari atas
    } else {
        emojiElement.style.animationName = 'riseAndRotate'; 
        emojiElement.style.top = '100vh'; // Mulai dari bawah
        // Karena ada transform di CSS, kita pastikan posisi awal translateY diabaikan
        emojiElement.style.transform = `translateX(-50%)`; 
    }

    fallingEmojiContainer.appendChild(emojiElement);

    // Hapus emoji setelah animasinya selesai untuk menghemat memori
    emojiElement.addEventListener('animationend', () => {
        emojiElement.remove();
    });
}

function startFallingEmojis() {
    // Buat emoji jatuh setiap 500ms (bisa diatur)
    // Cek apakah interval sudah ada agar tidak membuat banyak instance
    if (!window.emojiInterval) {
        window.emojiInterval = setInterval(createFallingEmoji, 500); 
    }
}
