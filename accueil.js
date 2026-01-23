/**
 * accueil.js - Gestion des interactions et de la session [8, 6]
 */

// Fonction de déconnexion
function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}

// Ouvrir la liste des audios
function openAudioList(contentId) {
    document.getElementById('audioModal').style.display = 'block';
    // Ici, vous pourriez charger les audios dynamiquement via une API
}

function closeModal() {
    document.getElementById('audioModal').style.display = 'none';
}

// Gestion Play/Pause [13, 14]
let currentAudio = null;
function toggleAudio(btn, audioUrl) {
    const icon = btn.querySelector('i');
    
    if (currentAudio &&!currentAudio.paused) {
        currentAudio.pause();
        icon.className = 'fas fa-play';
        if (currentAudio.src === audioUrl) return; // Si on clique sur le même, on s'arrête là
    }

    currentAudio = new Audio(audioUrl);
    currentAudio.play();
    icon.className = 'fas fa-pause';
}
<script type="module">
    import { auth } from './firebase-config.js';
    import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

    onAuthStateChanged(auth, (user) => {
        if (!user) {
            window.location.href = "index.html"; // Redirige si non connecté
        } else {
            // Optionnel : Mettre à jour la photo de profil partout
            const profilePics = document.querySelectorAll('.profile-img');
            profilePics.forEach(img => img.src = user.photoURL || 'https://via.placeholder.com/40');
        }
    });
</script>
