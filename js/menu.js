// menu para dispositivos mobiles
function toggleMenu() {
    var menuToggle = document.querySelector('.menu-toggle');
    var navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('open');
            menuToggle.classList.toggle('open');
        });
    }
}

// para iniciar la pagina
window.addEventListener('load', function() {
    toggleMenu();
});