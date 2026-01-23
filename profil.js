import { auth, storage, db } from './firebase-config.js';
import { updateProfile } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

async function handleUpdateProfile(e) {
    e.preventDefault();
    const user = auth.currentUser;
    const newName = document.getElementById('editName').value;
    const file = document.getElementById('uploadPhoto').files[0];

    try {
        let photoURL = user.photoURL;

        if (file) {
            const storageRef = ref(storage, `profiles/${user.uid}`);
            await uploadBytes(storageRef, file);
            photoURL = await getDownloadURL(storageRef);
        }

        await updateProfile(user, { displayName: newName, photoURL: photoURL });
        alert("Profil mis à jour !");
    } catch (error) {
        console.error(error);
    }
}

/**
 * profil.js - Logique de mise à jour et suppression [13, 10]
 */

// Prévisualisation de l'image avant modification
function previewImage(input) {
    if (input.files && input.files) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('previewPhoto').src = e.target.result;
        };
        reader.readAsDataURL(input.files);
    }
}

// Simulation de mise à jour du profil
function updateProfile(e) {
    e.preventDefault();
    const newName = document.getElementById('editName').value;
    // Logique d'envoi API ici...
    alert("Profil mis à jour avec succès!");
    window.location.href = "accueil.html";
}

// Gestion de la suppression de compte irréversible [13, 14]
function showDeleteConfirm() {
    document.getElementById('deleteModal').style.display = 'block';
}

function closeDeleteModal() {
    document.getElementById('deleteModal').style.display = 'none';
}

function executeAccountDeletion() {
    // 1. Appel API pour supprimer les données en base
    // 2. Nettoyage de la session locale
    localStorage.clear();
    alert("Votre compte a été supprimé définitivement. Nous sommes désolés de vous voir partir.");
    window.location.href = "index.html";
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

