// sliders para la pagina de modelos.html
var slideActual = 0;
var slides = document.querySelectorAll('.modelo-slide');
var totalSlides = slides.length;

// funcion para mostrar el slide
function mostrarSlide(n) {
    
    for (var i = 0; i < slides.length; i++) {
        slides[i].style.display = 'none';
    }
    
    
    if (slides[n]) {
        slides[n].style.display = 'block';
    }
    
    
    actualizarIndicadores(n);
}

// funcion para mostrar el siguiente slide
function siguienteSlide() {
    slideActual++;
    if (slideActual >= totalSlides) {
        slideActual = 0;
    }
    mostrarSlide(slideActual);
}

// funcion para ir al anterior slide seleccionado
function slideAnterior() {
    slideActual--;
    if (slideActual < 0) {
        slideActual = totalSlides - 1;
    }
    mostrarSlide(slideActual);
}

// cuando se selecciona un slide se actualiza instantaneamnte para ver el otro
function actualizarIndicadores(slideActivo) {
    var puntos = document.querySelectorAll('.slider-dot');
    for (var i = 0; i < puntos.length; i++) {
        puntos[i].classList.remove('active');
    }
    if (puntos[slideActivo]) {
        puntos[slideActivo].classList.add('active');
    }
}

// botones de izquierda y de la derecha para poder navegar en los slides
function crearBotones() {
    var container = document.querySelector('.slider-container');
    if (!container) return;
    
    
    var btnAnterior = document.createElement('button');
    btnAnterior.innerHTML = '❮';
    btnAnterior.className = 'slider-btn slider-prev';
    btnAnterior.onclick = function() { slideAnterior(); };
    
    
    var btnSiguiente = document.createElement('button');
    btnSiguiente.innerHTML = '❯';
    btnSiguiente.className = 'slider-btn slider-next';
    btnSiguiente.onclick = function() { siguienteSlide(); };
    
    container.appendChild(btnAnterior);
    container.appendChild(btnSiguiente);
}

// Crear indicadores (puntos)
function crearIndicadores() {
    var container = document.querySelector('.slider-container');
    if (!container) return;
    
    var indicadores = document.createElement('div');
    indicadores.className = 'slider-indicators';
    
    for (var i = 0; i < totalSlides; i++) {
        var punto = document.createElement('span');
        punto.className = 'slider-dot';
        punto.onclick = function(index) {
            return function() {
                slideActual = index;
                mostrarSlide(slideActual);
            };
        }(i);
        indicadores.appendChild(punto);
    }
    
    container.appendChild(indicadores);
}

// inicializar el slider cuando carga la página
window.onload = function() {
    slides = document.querySelectorAll('.modelo-slide');
    totalSlides = slides.length;
    
    if (slides.length > 0) {
        crearBotones();
        crearIndicadores();
        mostrarSlide(0);
        
        // Auto-avanzar cada 4 segundos
        setInterval(siguienteSlide, 4000);
    }
};
