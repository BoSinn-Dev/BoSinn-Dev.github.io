// Плавное появление элементов при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Анимация появления секций
    const sections = document.querySelectorAll('.section');
    const skillCards = document.querySelectorAll('.skill-card');
    const experienceItems = document.querySelectorAll('.experience-item');
    const projectItems = document.querySelectorAll('.project-item');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Добавляем элементы к наблюдению
    [...sections, ...skillCards, ...experienceItems, ...projectItems].forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Плавная прокрутка для якорных ссылок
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

    // Эффект параллакса для фона
    window.addEventListener('mousemove', function(e) {
        const elements = document.querySelectorAll('[class*="glow"]');
        elements.forEach(el => {
            const moveX = (e.clientX / window.innerWidth) * 20;
            const moveY = (e.clientY / window.innerHeight) * 20;
            
            if (el.classList.contains('header')) {
                el.style.backgroundPosition = `${moveX}px ${moveY}px`;
            }
        });
    });

    // Анимация при наведении на карточки
    const animateCards = document.querySelectorAll('.skill-card, .experience-item, .project-item');
    animateCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // Добавляем класс для активной навигации при прокрутке
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        // Добавляем эффект при прокрутке
        if (scrollPosition > 100) {
            document.body.style.background = 'linear-gradient(135deg, #0f1419 0%, #1a1a2e 100%)';
        }
    });
});

// Функция для счетчика (если нужно будет добавить статистику)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Галерея скриншотов для проектов
const projectGalleries = {
    agera: [
        'screenshots/agera/agera-bot-verification.png.jpg',
        'screenshots/agera/maya-start-command.png.jpg',
        'screenshots/agera/report-dialog.png.jpg',
        'screenshots/agera/commands-list.png.jpg',
        'screenshots/agera/ranks-commands.png.jpg'
    ],
    '8v': [],
    soulblade_economy: [
        'screenshots/soulblade_economy/soulblade-economy-1.png.jpg',
        'screenshots/soulblade_economy/soulblade-economy-2.png.jpg'
    ],
    soulblade_game: [],
    soulblade_owner: [
        'screenshots/soulblade_owner/soulblade-owner-1.png.jpg.jpg',
        'screenshots/soulblade_owner/soulblade-owner-2.png.jpg.jpg'
    ]
};

let currentGallery = null;
let currentSlide = 0;

function openGallery(projectName) {
    const gallery = projectGalleries[projectName];
    if (!gallery || gallery.length === 0) {
        console.log('No screenshots for this project yet');
        return;
    }
    
    currentGallery = projectName;
    currentSlide = 0;
    
    const modal = document.getElementById('galleryModal');
    modal.classList.add('active');
    
    showSlide(0);
    createDots(gallery.length);
    
    // Закрыть на Escape
    document.addEventListener('keydown', handleKeydown);
}

function closeGallery() {
    const modal = document.getElementById('galleryModal');
    modal.classList.remove('active');
    currentGallery = null;
    document.removeEventListener('keydown', handleKeydown);
}

function nextSlide() {
    const gallery = projectGalleries[currentGallery];
    currentSlide = (currentSlide + 1) % gallery.length;
    showSlide(currentSlide);
}

function prevSlide() {
    const gallery = projectGalleries[currentGallery];
    currentSlide = (currentSlide - 1 + gallery.length) % gallery.length;
    showSlide(currentSlide);
}

function showSlide(index) {
    const gallery = projectGalleries[currentGallery];
    const image = document.getElementById('galleryImage');
    const counter = document.getElementById('slideCounter');
    const dots = document.querySelectorAll('.dot');
    
    image.src = gallery[index];
    counter.textContent = `${index + 1}/${gallery.length}`;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function createDots(count) {
    const dotsContainer = document.getElementById('galleryDots');
    dotsContainer.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => {
            currentSlide = i;
            showSlide(i);
        };
        dotsContainer.appendChild(dot);
    }
}

function handleKeydown(e) {
    if (!currentGallery) return;
    
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'Escape') closeGallery();
}

// Закрыть галерею при клике на фон
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('galleryModal');
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeGallery();
        }
    });
});

// Добавляем поддержку темной темы и отключения эффектов для производительности
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
    document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none !important';
        el.style.transition = 'none !important';
    });
}