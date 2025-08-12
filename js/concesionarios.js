
// funcion para los links de los mapas de googles de las provincias
function cambiarMapa(provincia) {
    var iframe = document.getElementById('mapa-concesionarios');
    if (!iframe) return;
    
    var mapas = {
        'buenosaires': 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.0168618619756!2d-58.3815591!3d-34.6037181!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccacb9f8ff113%3A0x22fd08da6711928d!2sBuenos%20Aires%2C%20Argentina!5e0!3m2!1ses!2s!4v1699123456789!5m2!1ses!2s',
        'cordoba': 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d223700.1532113295!2d-64.1887761!3d-31.4200833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432985f478f5b69%3A0xb0a24f9a5366b092!2sC%C3%B3rdoba%2C%20Argentina!5e0!3m2!1ses!2s!4v1699123456789!5m2!1ses!2s',
        'santafe': 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109737.34837719356!2d-60.6393068!3d-31.6333333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b5a9adc40b15c1%3A0x2dee9c73897c131!2sSanta%20Fe%2C%20Argentina!5e0!3m2!1ses!2s!4v1699123456789!5m2!1ses!2s',
        'mendoza': 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d212270.5161542567!2d-68.8472674!3d-32.8894587!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e093ec45179bf%3A0x205a78f6d20efa3a!2sMendoza%2C%20Argentina!5e0!3m2!1ses!2s!4v1699123456789!5m2!1ses!2s',
        'tucuman': 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115746.16139893647!2d-65.2592618!3d-26.8082848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225d3ad7f30f1d%3A0xf8606cd659b8e3e4!2sSan%20Miguel%20de%20Tucum%C3%A1n%2C%20Tucum%C3%A1n%2C%20Argentina!5e0!3m2!1ses!2s!4v1699123456789!5m2!1ses!2s'
    };
    
    var urlMapa = mapas[provincia] || mapas['buenosaires'];
    iframe.src = urlMapa;
}

// se usa para que se inicie la pagina cuando el usuario entre y vea el mapa
window.addEventListener('load', function() {
    var selector = document.getElementById('provincia');
    
    if (selector) {
        selector.addEventListener('change', function() {
            cambiarMapa(selector.value);
        });
    }
});
