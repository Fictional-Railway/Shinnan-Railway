const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    if(navMenu) {
        navMenu.classList.toggle('show');
    }
});
