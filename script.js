// Menú hamburguesa
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Funcionalidad para mostrar/ocultar detalles de proyectos
function toggleDetalles(button) {
    const detalles = button.nextElementSibling;
    const isHidden = detalles.style.display === 'none';
    
    detalles.style.display = isHidden ? 'block' : 'none';
    button.textContent = isHidden ? 'Ocultar detalles' : 'Ver detalles';
}

// Manejo del formulario de contacto
function handleSubmit(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;
    
    // Validaciones básicas
    if (!nombre || !email || !mensaje) {
        alert('Por favor, completa todos los campos');
        return;
    }
    
    if (!validarEmail(email)) {
        alert('Por favor, ingresa un email válido');
        return;
    }
    
    // Mostrar confirmación
    const formulario = event.target;
    const confirmacion = document.getElementById('mensaje-confirmacion');
    
    confirmacion.style.display = 'block';
    formulario.reset();
    
    // Ocultar confirmación después de 5 segundos
    setTimeout(() => {
        confirmacion.style.display = 'none';
    }, 5000);
    
    console.log('Mensaje enviado:', { nombre, email, mensaje });
}

// Validar formato de email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Animación suave para elementos al hacer scroll
const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.proyecto-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observador.observe(card);
});

document.querySelectorAll('.habilidad').forEach(habilidad => {
    habilidad.style.opacity = '0';
    habilidad.style.transform = 'translateY(20px)';
    habilidad.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observador.observe(habilidad);
});

// Carrusel de Deportes
let currentDeporte = 0;
const deportesSlides = document.querySelectorAll('.deporte-slide');
const totalDeportes = deportesSlides.length;

function mostrarDeporte(index) {
    deportesSlides.forEach(slide => {
        slide.classList.remove('active', 'prev');
    });
    
    deportesSlides[index].classList.add('active');
    
    // Actualizar indicadores
    document.querySelectorAll('.indicador').forEach((ind, i) => {
        ind.classList.toggle('active', i === index);
    });
}

function cambiarDeporte(direccion) {
    currentDeporte = (currentDeporte + direccion + totalDeportes) % totalDeportes;
    mostrarDeporte(currentDeporte);
}

function irADeporte(index) {
    currentDeporte = index;
    mostrarDeporte(currentDeporte);
}

// Inicializar primer deporte
mostrarDeporte(0);

// Auto-cambio de carrusel cada 5 segundos
setInterval(() => {
    cambiarDeporte(1);
}, 5000);
