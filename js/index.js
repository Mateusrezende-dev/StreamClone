
document.addEventListener('DOMContentLoaded', () => {
    // Fecha o vídeo de abertura quando terminar, para liberar a navegação
    const introVideo = document.getElementById('introVideo');
    if (introVideo) {
        introVideo.addEventListener('ended', () => {
            const introSection = document.getElementById('intro');
            const main = document.querySelector('main');
            const themeToggle = document.querySelector('.theme-toggle');

            if (introSection) introSection.style.display = 'none';
            if (main) {
                main.classList.remove('main-hidden');
                main.classList.add('main-visible');
            }
            if (themeToggle) themeToggle.classList.remove('toggle-hidden');
            const logo = document.querySelector('.logo');
            if (logo) logo.classList.remove('logo-hidden');
        });

        // Se o vídeo não carregar ou o usuário já bloqueou autoplay, exibir o conteúdo após 8s como fallback
        setTimeout(() => {
            const main = document.querySelector('main');
            const themeToggle = document.querySelector('.theme-toggle');
            const logo = document.querySelector('.logo');
            if (main && main.classList.contains('main-hidden')) {
                main.classList.remove('main-hidden');
                main.classList.add('main-visible');
            }
            if (themeToggle && themeToggle.classList.contains('toggle-hidden')) {
                themeToggle.classList.remove('toggle-hidden');
            }
            if (logo && logo.classList.contains('logo-hidden')) {
                logo.classList.remove('logo-hidden');
            }
        }, 8000);
    }

    // Salva perfil ativo no localStorage ao clicar na foto/nome do perfil
    const perfilElements = document.querySelectorAll('.perfil');
    perfilElements.forEach(perfil => {
        const link = perfil.querySelector('a');
        const nome = perfil.querySelector('figcaption')?.textContent?.trim();
        const imgEl = perfil.querySelector('img');

        if (link && nome && imgEl) {
            link.addEventListener('click', () => {
                const imagem = imgEl.src; // URL absoluta obtida do elemento
                localStorage.setItem('perfilAtivoNome', nome);
                localStorage.setItem('perfilAtivoImagem', imagem);
            });
        }
    });
});
