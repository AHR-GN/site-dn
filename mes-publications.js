/**
 * mes-publications.js - Gestion des actions et droits [2, 3]
 */

// Simulation de redirection pour modification (pré-chargement)
function editPublication(id) {
    // Redirige vers la page de publication avec l'ID en paramètre
    window.location.href = `publier.html?id=${id}`;
}

// Suppression avec confirmation
function deletePublication(id) {
    if(confirm("Voulez-vous vraiment supprimer ce contenu? Cette action est irréversible.")) {
        document.getElementById(`card-${id}`).remove();
        // Appel API de suppression ici
    }
}

// Gestion du modal de partage
function openShareModal(id) {
    document.getElementById('shareModal').style.display = 'block';
}

function closeShareModal() {
    document.getElementById('shareModal').style.display = 'none';
}

// Ajout d'un ami avec droits 
function addFriend(event) {
    event.preventDefault();
    const email = document.getElementById('friendEmail').value;
    const role = document.getElementById('friendRole').value;
    
    // Création de l'élément visuel dans le modal
    const list = document.getElementById('existingFriends');
    const item = document.createElement('div');
    item.className = 'friend-item';
    item.innerHTML = `<span>${email} (${role})</span> <i class="fas fa-times remove-friend" onclick="this.parentElement.remove()"></i>`;
    list.prepend(item);
    
    // Réinitialisation du champ
    document.getElementById('friendEmail').value = '';
    alert(`Droit de "${role}" octroyé à ${email}`);
}

function removeFriend(email) {
    // Logique de retrait des droits en base de données
    alert(`Accès révoqué pour ${email}`);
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
