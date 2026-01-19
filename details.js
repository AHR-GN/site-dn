/**
 * details.js - Gestion du lecteur audio et de la playlist 
 */

let currentPlayingAudio = null;
let currentBtn = null;

/**
 * Gère le bouton Play/Pause de manière unique 
 */
function handlePlay(btn, audioId) {
    const audio = document.getElementById(audioId);
    const icon = btn.querySelector('i');

    // Si on clique sur un autre audio pendant qu'un joue
    if (currentPlayingAudio && currentPlayingAudio!== audio) {
        currentPlayingAudio.pause();
        currentBtn.querySelector('i').className = 'fas fa-play';
    }

    // Bascule lecture/pause 
    if (audio.paused) {
        audio.play();
        icon.className = 'fas fa-pause';
    } else {
        audio.pause();
        icon.className = 'fas fa-play';
    }

    currentPlayingAudio = audio;
    currentBtn = btn;

    // Reset à la fin de l'audio
    audio.onended = () => {
        icon.className = 'fas fa-play';
        currentPlayingAudio = null;
    };
}