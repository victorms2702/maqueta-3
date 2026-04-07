document.addEventListener('DOMContentLoaded', function() {
    // Menú responsive
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav-menu');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }

    // Animación reveal al hacer scroll
    const reveals = document.querySelectorAll('.reveal');

    function revealOnScroll() {
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    // Inicializar y escuchar eventos de scroll
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Ejecutar una vez al cargar por si hay elementos visibles de inicio

    // Carrusel Automático
    const carouselItems = document.querySelectorAll('.carousel-item');
    let currentSlide = 0;

    if (carouselItems.length > 0) {
        setInterval(() => {
            // Quitar clase active del slide actual
            carouselItems[currentSlide].classList.remove('active');
            
            // Incrementar índice y volver a 0 si llega al final
            currentSlide = (currentSlide + 1) % carouselItems.length;
            
            // Añadir clase active al nuevo slide
            carouselItems[currentSlide].classList.add('active');
        }, 4000); // 4000ms = 4 segundos porque 2 segundos es muy rápido para leer
    }

    // Validación de formulario de contacto
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const mensaje = document.getElementById('mensaje').value;
            
            if (nombre.trim() === '' || email.trim() === '' || mensaje.trim() === '') {
                alert('Por favor, complete todos los campos requeridos.');
                return;
            }
            
            // Simulación de envío
            alert('Mensaje enviado correctamente. Nos pondremos en contacto pronto.');
            contactForm.reset();
        });
    }
});
