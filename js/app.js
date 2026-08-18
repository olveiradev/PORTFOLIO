// ==========================================================================
// PORTFOLIO DE JOSÉ - INTERACTIVIDAD & PERFORMANCE
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializar iconos de Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Efecto de cabecera flotante en scroll
    const header = document.querySelector('.navbar-container');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Menú móvil (Toggle Burger con bloqueo de scroll y accesibilidad)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navLinkItems = document.querySelectorAll('.nav-link');

    function closeMobileMenu() {
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
            if (mobileMenuBtn) {
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    if (typeof lucide !== 'undefined') lucide.createIcons();
                }
            }
        }
    }

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');

        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navLinks.classList.toggle('active');
            mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            document.body.style.overflow = isOpen ? 'hidden' : '';
            
            // Animación del icono burger a X
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
                if (typeof lucide !== 'undefined') lucide.createIcons();
            }
        });

        // Cerrar menú al hacer clic en un enlace
        navLinkItems.forEach(item => {
            item.addEventListener('click', () => {
                closeMobileMenu();
            });
        });

        // Cerrar menú al hacer clic fuera del navbar
        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                closeMobileMenu();
            }
        });

        // Restaurar estado al redimensionar a pantallas grandes
        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) {
                closeMobileMenu();
            }
        });
    }

    // 4. Efecto de Escritura Automática (Typewriter) en Hero con palabras deportivas/performance
    const typingText = document.getElementById('typing-text');
    if (typingText) {
        const words = ['Web', 'E-commerce & Marketplaces', 'Full-Stack & DAW', 'High Performance UI'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 130;

        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                // Borrando texto
                typingText.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 60;
            } else {
                // Escribiendo texto
                typingText.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 120;
            }

            // Cambiar dirección de escritura
            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2200;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 400;
            }

            setTimeout(type, typeSpeed);
        }
        
        // Iniciar la animación
        setTimeout(type, 800);
    }

    // 5. Efecto 3D Tilt & Spotlight Dinámico en Tarjetas de Proyectos
    const projectCards = document.querySelectorAll('.project-card-interactive');
    projectCards.forEach(card => {
        let isHovered = false;

        card.addEventListener('mouseenter', () => {
            isHovered = true;
            card.style.transition = 'transform 0.1s ease-out, box-shadow 0.3s ease, border-color 0.3s ease';
        });

        card.addEventListener('mousemove', (e) => {
            if (!isHovered) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Spotlight coordenadas CSS
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            // Cálculo de rotación 3D (-8deg a +8deg)
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -7;
            const rotateY = ((x - centerX) / centerX) * 7;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            isHovered = false;
            card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease, border-color 0.5s ease';
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // 6. Filtro interactivo de Proyectos
    const filterButtons = document.querySelectorAll('.projects-filter-container .filter-btn');
    const projectItems = document.querySelectorAll('.project-card-interactive');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'flex';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 6.1 Filtro interactivo de Tecnologías
    const techFilterButtons = document.querySelectorAll('.tech-filter-container .filter-btn');
    const techBlocks = document.querySelectorAll('.tech-category-block');

    techFilterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            techFilterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-tech-filter');

            techBlocks.forEach(block => {
                const groupCategory = block.getAttribute('data-category-group');
                if (filterValue === 'all' || groupCategory === filterValue) {
                    block.style.display = 'flex';
                    setTimeout(() => {
                        block.style.opacity = '1';
                        block.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    block.style.opacity = '0';
                    block.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        block.style.display = 'none';
                    }, 250);
                }
            });
        });
    });

    // 7. Scroll Reveal (Aparición suave al hacer scroll)
    const revealItems = document.querySelectorAll('.reveal-item');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealItems.forEach(item => {
            observer.observe(item);
        });
    } else {
        revealItems.forEach(item => {
            item.classList.add('revealed');
        });
    }

    // 8. Manejo del Formulario de Contacto
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', () => {
            const btnSubmit = contactForm.querySelector('.btn-submit');
            if (btnSubmit) {
                btnSubmit.innerHTML = `<span>Enviando mensaje...</span>`;
                btnSubmit.style.opacity = '0.8';
                btnSubmit.style.pointerEvents = 'none';
            }
        });
    }

    // 9. Animación de Revelado de Letras (Estilo Robb Owen)
    const editorialTitles = document.querySelectorAll('.reveal-text-block');
    editorialTitles.forEach(block => {
        const lines = block.querySelectorAll('.reveal-line');
        let globalCharIndex = 0;

        lines.forEach(line => {
            const rawText = line.textContent.trim();
            line.innerHTML = ''; // Vaciar para reconstruir con spans

            // Separar caracteres manteniendo espacios
            const chars = rawText.split('');
            chars.forEach((char) => {
                const charSpan = document.createElement('span');
                charSpan.className = 'reveal-char';

                const innerSpan = document.createElement('span');
                innerSpan.className = 'reveal-char-inner';
                innerSpan.textContent = char === ' ' ? '\u00A0' : char;
                innerSpan.style.transitionDelay = `${(globalCharIndex * 35) + 150}ms`;

                charSpan.appendChild(innerSpan);
                line.appendChild(charSpan);
                globalCharIndex++;
            });
        });

        // Activar la animación tras cargar
        setTimeout(() => {
            block.classList.add('revealed');
        }, 100);
    });

    // 10. Avatar de Contorno: Seguimiento Interactivo de Mirada & Parallax
    const avatarCard = document.getElementById('avatar-interactive');
    const headGroup = document.getElementById('avatar-head-group');
    const pupilLeft = document.getElementById('pupil-left');
    const pupilRight = document.getElementById('pupil-right');

    if (avatarCard && headGroup) {
        window.addEventListener('mousemove', (e) => {
            const rect = avatarCard.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const cardCenterY = rect.top + rect.height / 2;

            // Calcular diferencia normalizada (-1 a 1)
            const deltaX = Math.max(-1, Math.min(1, (e.clientX - cardCenterX) / (window.innerWidth / 2)));
            const deltaY = Math.max(-1, Math.min(1, (e.clientY - cardCenterY) / (window.innerHeight / 2)));

            // Rotación sutil de la cabeza y gafas
            const rotX = -deltaY * 8;
            const rotY = deltaX * 10;
            const transX = deltaX * 6;
            const transY = deltaY * 4;

            headGroup.style.transform = `translate(${transX}px, ${transY}px) rotate(${deltaX * 2.5}deg)`;

            // Movimiento preciso de pupilas
            if (pupilLeft && pupilRight) {
                const pupilMoveX = deltaX * 5.5;
                const pupilMoveY = deltaY * 4.5;
                pupilLeft.style.transform = `translate(${pupilMoveX}px, ${pupilMoveY}px)`;
                pupilRight.style.transform = `translate(${pupilMoveX}px, ${pupilMoveY}px)`;
            }

            // Inclinación 3D de la tarjeta
            avatarCard.style.transform = `rotateX(${rotX * 0.6}deg) rotateY(${rotY * 0.6}deg)`;
        });

        // Restaurar posición cuando el ratón sale de la ventana
        document.addEventListener('mouseleave', () => {
            headGroup.style.transform = 'translate(0, 0) rotate(0)';
            if (pupilLeft && pupilRight) {
                pupilLeft.style.transform = 'translate(0, 0)';
                pupilRight.style.transform = 'translate(0, 0)';
            }
            avatarCard.style.transform = 'rotateX(0) rotateY(0)';
        });
    }

    // 11. Botón Interactivo de Copiar Correo (con portapapeles y tooltip animado)
    const btnCopyEmail = document.getElementById('btnCopyEmail');
    if (btnCopyEmail) {
        const copyTooltip = document.getElementById('copyTooltip');
        const emailToCopy = 'olveiradev@gmail.com';

        btnCopyEmail.addEventListener('click', async (e) => {
            e.preventDefault();
            e.stopPropagation();

            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(emailToCopy);
                } else {
                    const textArea = document.createElement('textarea');
                    textArea.value = emailToCopy;
                    textArea.style.position = 'fixed';
                    textArea.style.opacity = '0';
                    document.body.appendChild(textArea);
                    textArea.focus();
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                }

                btnCopyEmail.classList.add('copied');
                if (copyTooltip) copyTooltip.textContent = '¡Copiado! ✓';

                const copyIcon = btnCopyEmail.querySelector('i') || btnCopyEmail.querySelector('svg');
                if (copyIcon) {
                    copyIcon.setAttribute('data-lucide', 'check');
                    if (typeof lucide !== 'undefined') lucide.createIcons();
                }

                setTimeout(() => {
                    btnCopyEmail.classList.remove('copied');
                    if (copyTooltip) copyTooltip.textContent = 'Copiar';
                    const iconReset = btnCopyEmail.querySelector('i') || btnCopyEmail.querySelector('svg');
                    if (iconReset) {
                        iconReset.setAttribute('data-lucide', 'copy');
                        if (typeof lucide !== 'undefined') lucide.createIcons();
                    }
                }, 2200);
            } catch (err) {
                console.error('Error al copiar correo:', err);
            }
        });
    }
});
