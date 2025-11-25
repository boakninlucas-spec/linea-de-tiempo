// ============================================
// DATOS DE LOS EVENTOS - Array principal
// ============================================
const events = [
    {
        year: 1969,
        title: 'ARPANET',
        desc: 'Nace la primera red de computadoras, conectando cuatro nodos universitarios en Estados Unidos. El inicio de la era digital.'
    },
    {
        year: 1991,
        title: 'World Wide Web',
        desc: 'Tim Berners-Lee presenta la WWW al mundo, revolucionando el acceso a la información con el protocolo HTTP y el lenguaje HTML.'
    },
    {
        year: 1998,
        title: 'Google',
        desc: 'Larry Page y Sergey Brin lanzan Google, transformando para siempre la forma en que buscamos y organizamos la información global.'
    },
    {
        year: 2004,
        title: 'Redes Sociales',
        desc: 'Facebook abre sus puertas al público, inaugurando la era de las redes sociales masivas y la conexión global instantánea.'
    },
    {
        year: 2007,
        title: 'Internet Móvil / Smartphones',
        desc: 'El lanzamiento del iPhone marca el comienzo del internet en el bolsillo, llevando la conectividad a cualquier lugar y momento.'
    },
    {
        year: 2010,
        title: 'Cloud Computing',
        desc: 'La computación en la nube se consolida, permitiendo acceso a datos y aplicaciones desde cualquier dispositivo conectado.'
    },
    {
        year: 2019,
        title: '5G & IoT',
        desc: 'La tecnología 5G despliega velocidades ultrarrápidas, impulsando el Internet de las Cosas y conectando miles de millones de dispositivos.'
    },
    {
        year: 2020,
        title: 'Web Impulsada por IA',
        desc: 'La inteligencia artificial se integra profundamente en servicios web, personalizando experiencias y automatizando tareas complejas.'
    },
    {
        year: 2021,
        title: 'Web3 / Descentralización',
        desc: 'Blockchain y criptomonedas impulsan una nueva visión de internet descentralizada, donde los usuarios controlan sus propios datos.'
    },
    // Se eliminaron eventos futuros por solicitud: 2025, 2028, 2030
];

// ============================================
// FUNCIÓN PRINCIPAL - Genera la línea del tiempo
// ============================================
function renderTimeline() {
    const timelineContainer = document.getElementById('timeline');
    
    // Ordenar eventos cronológicamente
    const sortedEvents = [...events].sort((a, b) => a.year - b.year);
    
    // Generar HTML para cada evento
    sortedEvents.forEach((event, index) => {
        // Alternar entre izquierda y derecha
        const position = index % 2 === 0 ? 'left' : 'right';
        
        // Crear elemento del evento
        const eventElement = document.createElement('div');
        eventElement.className = `timeline__event timeline__event--${position}`;
        
        // Construir el contenido HTML
        eventElement.innerHTML = `
            <div class="timeline__card">
                <div class="timeline__year">${event.year}</div>
                <h3 class="timeline__title">${event.title}</h3>
                <p class="timeline__desc">${event.desc}</p>
            </div>
            <div class="timeline__marker"></div>
        `;
        
        // Agregar al contenedor
        timelineContainer.appendChild(eventElement);
    });
    
    // Inicializar el observer para animaciones
    initIntersectionObserver();
}

// ============================================
// INTERSECTION OBSERVER - Animación al aparecer
// ============================================
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar todos los eventos
    document.querySelectorAll('.timeline__event').forEach(event => {
        observer.observe(event);
    });
}

// ============================================
// INICIALIZACIÓN - Ejecutar al cargar el DOM
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    renderTimeline();
    
    // Exponer datos para depuración
    window.timelineData = events;
    console.log('Línea del tiempo cargada con', events.length, 'eventos');
});