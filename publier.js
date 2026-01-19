/**
 * Bascule l'affichage des champs selon le type sélectionné 
 */
function toggleFormFields() {
    const type = document.getElementById('contentType').value;
    const fieldsCours = document.getElementById('fieldsCours');
    const fieldsPreche = document.getElementById('fieldsPreche');
    
    // Réinitialisation
    fieldsCours.style.display = 'none';
    fieldsPreche.style.display = 'none';
    
    // Activation selon choix
    if (type === 'cours') {
        fieldsCours.style.display = 'block';
        setRequired(fieldsCours, true);
        setRequired(fieldsPreche, false);
    } else if (type === 'preche') {
        fieldsPreche.style.display = 'block';
        setRequired(fieldsPreche, true);
        setRequired(fieldsCours, false);
    }
}

/**
 * Rend les champs obligatoires dynamiquement 
 */
function setRequired(container, isRequired) {
    const inputs = container.querySelectorAll('input');
    inputs.forEach(input => {
        input.required = isRequired;
    });
}

/**
 * Liste les audios sélectionnés pour les cours (Gestion multiple) 
 */
function listSelectedAudios() {
    const input = document.getElementById('audioFiles');
    const preview = document.getElementById('audioListPreview');
    preview.innerHTML = '';
    
    const files = Array.from(input.files);
    files.forEach((file, index) => {
        const item = document.createElement('div');
        item.className = 'file-item';
        item.innerHTML = `
            <span><i class="fas fa-music"></i> ${file.name}</span>
            <span style="color: #888;">${(file.size / 1024 / 1024).toFixed(2)} MB</span>
        `;
        preview.appendChild(item);
    });
}

/**
 * Simulation de publication sécurisée 
 */
function handleUpload(event) {
    event.preventDefault();
    // Ici, vous enverriez les données FormData vers votre API sécurisée
    alert("Contenu sécurisé et prêt pour la publication!");
    window.location.href = "accueil.html";
}