import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    const kidsLink = document.querySelector('.kids-link');
    const profileIcon = document.querySelector('.profile-icon');

    if (kidsLink) {
        kidsLink.textContent = nomePerfil || 'Usuário';
    }

    if (profileIcon) {
        profileIcon.src = imagemPerfil || 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png';
    }

    // Depuração (apague depois se quiser)
    console.log('localStorage perfilAtivoNome:', nomePerfil);
    console.log('localStorage perfilAtivoImagem:', imagemPerfil);

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
