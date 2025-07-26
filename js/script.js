// Navegación suave para enlaces con anclas
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto de scroll en la navegación
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(252, 228, 236, 0.98)';
        nav.style.boxShadow = '0 2px 20px rgba(233, 30, 99, 0.15)';
    } else {
        nav.style.background = 'rgba(252, 228, 236, 0.95)';
        nav.style.boxShadow = '0 2px 10px rgba(233, 30, 99, 0.1)';
    }
});

// Animaciones al hacer scroll - Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar todas las tarjetas para animaciones
document.querySelectorAll('.service-card, .package-card, .contact-info, .schedule').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Funcionalidad adicional: Efecto hover en botones de paquetes
document.querySelectorAll('.package-card .btn').forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(-2px) scale(1)';
    });
});

// Función para mostrar/ocultar detalles de servicios (opcional)
function toggleServiceDetails(cardElement) {
    const description = cardElement.querySelector('p');
    if (description.style.maxHeight === '0px' || !description.style.maxHeight) {
        description.style.maxHeight = description.scrollHeight + 'px';
        description.style.opacity = '1';
    } else {
        description.style.maxHeight = '0px';
        description.style.opacity = '0';
    }
}

// Validación simple para formularios (si se agregan más adelante)
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#e91e63';
            isValid = false;
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    return isValid;
}

// Efecto de partículas en el header (opcional - versión simple)
function createFloatingElements() {
    const header = document.querySelector('.header');
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            pointer-events: none;
            animation: float ${Math.random() * 3 + 2}s infinite ease-in-out;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        header.appendChild(particle);
    }
}

// CSS para la animación de partículas
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.5;
        }
        50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Inicializar efectos cuando la página esté cargada
document.addEventListener('DOMContentLoaded', () => {
    // Crear elementos flotantes en el header
    createFloatingElements();
    
    // Agregar efecto de clic a las tarjetas de servicio
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('expanded');
        });
    });
    
    // Mostrar mensaje de bienvenida (opcional)
    setTimeout(() => {
        console.log('¡Bienvenido a Belleza Total! 💄✨');
    }, 1000);
});