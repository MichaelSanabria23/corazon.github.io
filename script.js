// Variables globales
let currentPhotoIndex = 0;
let totalPhotos = 49;
let slideshowInterval;
let isMusicPlaying = false;
let isTyping = false;
let typingSpeed = 50;
let photoChangeInterval = 5000;

// Elementos del DOM
const welcomeSection = document.getElementById('welcome');
const mainSection = document.getElementById('main-section');
const startBtn = document.getElementById('start-btn');
const musicBtn = document.getElementById('music-btn');
const infoBtn = document.getElementById('info-btn');
const closeModalBtn = document.getElementById('close-modal');
const modalOverlay = document.getElementById('modal-overlay');
const currentImage = document.getElementById('current-image');
const currentPhotoElement = document.getElementById('current-photo');
const totalPhotosElement = document.getElementById('total-photos');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const backgroundMusic = document.getElementById('background-music');
const typingText = document.getElementById('typing-text');
const textLine1 = document.getElementById('text-line-1');
const textLine2 = document.getElementById('text-line-2');
const textLine3 = document.getElementById('text-line-3');
const dailyQuote = document.getElementById('daily-quote');

// Mensajes adaptados para diferentes tamaños de pantalla
const getWelcomeMessage = () => {
    const width = window.innerWidth;
    
    // Mensajes para pantallas grandes
    const longMessages = [
        "Respirá... esto es un lugar seguro.",
        "Aquí guardo los recuerdos más hermosos de mi vida.",
        "Un espacio para recordar que el amor verdadero existe.",
        "Donde vengo cuando necesito recordar lo que vale la pena."
    ];
    
    // Mensajes cortos para pantallas pequeñas
    const shortMessages = [
        "Respirá... esto es un lugar seguro.",
        "Aquí guardo mis recuerdos más hermosos.",
        "Un espacio para el amor verdadero.",
        "Mi refugio personal."
    ];
    
    if (width >= 768) {
        return longMessages[Math.floor(Math.random() * longMessages.length)];
    } else {
        return shortMessages[Math.floor(Math.random() * shortMessages.length)];
    }
};

// Frases para mostrar debajo de las fotos
const emotionalLines = [
    "Cada foto es un recuerdo que me mantiene de pie.",
    "Ella es lo más lindo que llegó a mi vida.",
    "Y aunque a veces estemos lejos, nuestro amor es más fuerte.",
    "Tu sonrisa ilumina hasta mis días más oscuros.",
    "En cada recuerdo contigo encuentro paz.",
    "Eres mi razón para creer en el amor verdadero.",
    "Nuestros momentos juntos son mi tesoro más valioso."
];

// Frases para la sección de "frase del día"
const dailyQuotes = [
    "El amor no necesita ser perfecto, solo necesita ser verdadero.",
    "A veces las personas más pequeñas ocupan el lugar más grande en tu corazón.",
    "El amor es la única fuerza capaz de transformar un enemigo en amigo.",
    "Amar no es mirarse el uno al otro, es mirar juntos en la misma dirección.",
    "El mejor amor es aquel que despierta el alma y nos hace aspirar a más.",
    "El amor verdadero no tiene final feliz, porque simplemente no tiene final."
];

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Configurar volumen de la música
    backgroundMusic.volume = 0.3;
    
    // Establecer el número total de fotos
    totalPhotosElement.textContent = totalPhotos;
    
    // Iniciar la experiencia
    startWelcomeMessage();
    
    // Cargar la primera foto
    loadPhoto(currentPhotoIndex);
    
    // Configurar eventos
    setupEventListeners();
    
    // Establecer frase del día aleatoria
    setDailyQuote();
});

// Configurar todos los event listeners
function setupEventListeners() {
    // Botón para iniciar la experiencia
    startBtn.addEventListener('click', startExperience);
    
    // Botones de navegación de fotos
    prevBtn.addEventListener('click', showPreviousPhoto);
    nextBtn.addEventListener('click', showNextPhoto);
    
    // Botón de música
    musicBtn.addEventListener('click', toggleMusic);
    
    // Botón de información y cerrar modal
    infoBtn.addEventListener('click', showInfoModal);
    closeModalBtn.addEventListener('click', hideInfoModal);
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            hideInfoModal();
        }
    });
    
    // Permitir navegación con teclado
    document.addEventListener('keydown', handleKeyPress);
    
    // Redimensionar ventana para ajustar textos
    window.addEventListener('resize', handleResize);
}

// Manejar redimensionado de ventana
function handleResize() {
    // Si estamos en la sección de bienvenida y ya se escribió el texto
    if (!welcomeSection.classList.contains('hidden') && typingText.textContent) {
        // Reescribir el mensaje con el tamaño adecuado
        const currentText = typingText.textContent;
        typingText.textContent = '';
        const newMessage = getWelcomeMessage();
        
        // Solo reescribir si el mensaje es diferente
        if (currentText !== newMessage) {
            typeWriterEffect(typingText, newMessage, 0);
        }
    }
}

// Iniciar mensaje de bienvenida con efecto de máquina de escribir
function startWelcomeMessage() {
    const message = getWelcomeMessage();
    typeWriterEffect(typingText, message, 0);
}

// Efecto de máquina de escribir
function typeWriterEffect(element, text, i) {
    if (i < text.length) {
        isTyping = true;
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(function() {
            typeWriterEffect(element, text, i);
        }, typingSpeed);
    } else {
        isTyping = false;
        setTimeout(() => {
            startBtn.style.opacity = "1";
        }, 500);
    }
}

// Iniciar la experiencia visual
function startExperience() {
    // Ocultar sección de bienvenida con animación
    welcomeSection.style.opacity = "0";
    welcomeSection.style.transition = "opacity 1s ease";
    
    setTimeout(() => {
        welcomeSection.classList.add('hidden');
        // Mostrar sección principal con animación
        mainSection.classList.remove('hidden');
        
        // Iniciar el slideshow automático
        startSlideshow();
        
        // Mostrar texto emocional con animación
        showEmotionalText();
    }, 1000);
}

// Cargar una foto específica
function loadPhoto(index) {
    // Asegurarse de que el índice esté dentro del rango
    if (index < 0) {
        currentPhotoIndex = totalPhotos - 1;
    } else if (index >= totalPhotos) {
        currentPhotoIndex = 0;
    } else {
        currentPhotoIndex = index;
    }
    
    // Actualizar contador
    currentPhotoElement.textContent = currentPhotoIndex + 1;
    
    // Crear la URL de la imagen (prueba con diferentes extensiones)
    const imageName = currentPhotoIndex + 1;
    const extensions = ['.jpeg', '.jpg', '.JPG', '.JPEG', '.png', '.PNG', '.webp', '.WEBP'];
    
    function tryLoadImage(extensionIndex) {
        if (extensionIndex >= extensions.length) {
            // Si ninguna extensión funciona, mostrar imagen de respaldo
            console.warn(`No se pudo cargar la imagen: ${imageName}`);
            currentImage.src = "data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'%3e%3crect width='100%25' height='100%25' fill='%232d1b3e'/%3e%3ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='24' fill='%23ffb6c1'%3eRecuerdo %23" + (currentPhotoIndex + 1) + "%3c/text%3e%3c/svg%3e";
            return;
        }
        
        const imageUrl = `img/${imageName}${extensions[extensionIndex]}`;
        const img = new Image();
        
        img.onload = function() {
            // Aplicar efecto de transición
            currentImage.classList.add('photo-enter');
            
            // Establecer la fuente de la imagen
            currentImage.src = imageUrl;
            currentImage.alt = `Recuerdo especial #${currentPhotoIndex + 1}`;
            
            // Quitar la clase de animación después de que termine
            setTimeout(() => {
                currentImage.classList.remove('photo-enter');
            }, 1500);
            
            // Aplicar zoom lento
            applySlowZoom();
        };
        
        img.onerror = function() {
            // Intentar con la siguiente extensión
            tryLoadImage(extensionIndex + 1);
        };
        
        img.src = imageUrl;
    }
    
    tryLoadImage(0);
}

// Aplicar efecto de zoom lento a la imagen actual
function applySlowZoom() {
    // Reiniciar transformación
    currentImage.style.transform = 'scale(1)';
    
    // Aplicar zoom lento después de un pequeño retraso
    setTimeout(() => {
        currentImage.style.transition = 'transform 15s ease';
        currentImage.style.transform = 'scale(1.1)';
    }, 100);
}

// Mostrar foto anterior
function showPreviousPhoto() {
    // Reiniciar el intervalo del slideshow
    resetSlideshow();
    
    // Cargar foto anterior
    loadPhoto(currentPhotoIndex - 1);
    
    // Mostrar nuevo texto emocional
    showEmotionalText();
}

// Mostrar siguiente foto
function showNextPhoto() {
    // Reiniciar el intervalo del slideshow
    resetSlideshow();
    
    // Cargar siguiente foto
    loadPhoto(currentPhotoIndex + 1);
    
    // Mostrar nuevo texto emocional
    showEmotionalText();
}

// Iniciar slideshow automático
function startSlideshow() {
    // Limpiar cualquier intervalo existente
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
    }
    
    // Establecer nuevo intervalo
    slideshowInterval = setInterval(() => {
        showNextPhoto();
    }, photoChangeInterval);
}

// Reiniciar el slideshow
function resetSlideshow() {
    // Limpiar intervalo existente
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
    }
    
    // Volver a iniciar el slideshow
    startSlideshow();
}

// Mostrar texto emocional con animación
function showEmotionalText() {
    // Ocultar todas las líneas primero
    [textLine1, textLine2, textLine3].forEach(line => {
        line.classList.remove('visible');
    });
    
    // Seleccionar líneas aleatorias del array
    const shuffledLines = [...emotionalLines].sort(() => 0.5 - Math.random());
    const selectedLines = shuffledLines.slice(0, 3);
    
    // Asignar texto a cada línea con animación escalonada
    setTimeout(() => {
        textLine1.textContent = selectedLines[0];
        textLine1.classList.add('visible');
    }, 500);
    
    setTimeout(() => {
        textLine2.textContent = selectedLines[1];
        textLine2.classList.add('visible');
    }, 1000);
    
    setTimeout(() => {
        textLine3.textContent = selectedLines[2];
        textLine3.classList.add('visible');
    }, 1500);
}

// Establecer frase del día aleatoria
function setDailyQuote() {
    const randomIndex = Math.floor(Math.random() * dailyQuotes.length);
    dailyQuote.textContent = `"${dailyQuotes[randomIndex]}"`;
}

// Alternar reproducción de música
function toggleMusic() {
    const musicIcon = musicBtn.querySelector('i');
    const musicText = musicBtn.querySelector('span');
    
    if (isMusicPlaying) {
        // Pausar música
        backgroundMusic.pause();
        musicIcon.className = 'fas fa-play';
        musicText.textContent = 'Reproducir música';
    } else {
        // Reproducir música
        backgroundMusic.play().catch(e => {
            console.log("La reproducción automática fue bloqueada:", e);
            musicText.textContent = 'Haz clic para reproducir';
        });
        musicIcon.className = 'fas fa-pause';
        musicText.textContent = 'Pausar música';
    }
    
    isMusicPlaying = !isMusicPlaying;
}

// Mostrar modal de información
function showInfoModal() {
    modalOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Ocultar modal de información
function hideInfoModal() {
    modalOverlay.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Manejar pulsaciones de teclas
function handleKeyPress(e) {
    if (!mainSection.classList.contains('hidden')) {
        switch(e.key) {
            case 'ArrowLeft':
                showPreviousPhoto();
                break;
            case 'ArrowRight':
                showNextPhoto();
                break;
            case ' ':
                e.preventDefault();
                toggleMusic();
                break;
            case 'Escape':
                hideInfoModal();
                break;
        }
    }
}

// Pre-cargar imágenes para mejor experiencia
function preloadImages() {
    for (let i = 1; i <= totalPhotos; i++) {
        const extensions = ['.jpeg', '.jpg', '.JPG', '.JPEG', '.png', '.PNG'];
        extensions.forEach(ext => {
            const img = new Image();
            img.src = `img/${i}${ext}`;
        });
    }
}

// Iniciar precarga de imágenes
window.addEventListener('load', preloadImages);