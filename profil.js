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