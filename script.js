// JavaScript لتفعيل التنقل والوظائف التفاعلية
document.addEventListener('DOMContentLoaded', function() {
    // تفعيل/تعطيل القائمة المنسدلة على الأجهزة الصغيرة
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-times');
        });
    }

    // التمرير السلس عند النقر على روابط التنقل
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            // إغلاق القائمة المنسدلة إذا كانت مفتوحة
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
            }
            
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // تأثير التمرير عند النقر على السهم في الرأس
    const scrollDown = document.querySelector('.scroll-down');
    if (scrollDown) {
        scrollDown.addEventListener('click', function() {
            const nav = document.querySelector('nav');
            if (nav) {
                window.scrollTo({
                    top: nav.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }

    // إضافة تأثيرات حركة عند التمرير
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// بيانات العصور التاريخية للنافذة المنبثقة
const agesData = {
    'pharaonic': {
        title: 'العصر الفرعوني',
        period: '3100 ق.م - 332 ق.م',
        description: 'يعتبر العصر الفرعوني من أطول العصور التاريخية وأكثرها إنجازاً في تاريخ مصر...',
        image: 'images/العصر-الفرعوني.jpg',
        achievements: [
            {
                title: 'توحيد مصر العليا والسفلى تحت حكم الملك مينا',
                details: 'تم توحيد مصر العليا والسفلى حوالي عام 3100 ق.م تحت حكم الملك مينا (نارمر)، الذي أسس الأسرة الأولى.'
            },
            // يمكنك إضافة المزيد من الإنجازات هنا
        ]
    },
    // يمكنك إضافة بيانات العصور الأخرى هنا
};

// فتح النافذة المنبثقة للعصور التاريخية
function setupAgeModals() {
    const ageCards = document.querySelectorAll('.age-card');
    const ageModal = document.getElementById('age-modal');
    
    if (ageCards.length && ageModal) {
        ageCards.forEach(card => {
            card.addEventListener('click', function() {
                const age = this.getAttribute('data-age');
                const ageData = agesData[age];
                
                // تعبئة البيانات في النافذة المنبثقة
                // ...
                
                ageModal.style.display = 'block';
            });
        });
    }
}

// إغلاق النوافذ المنبثقة
function setupModalClosers() {
    const closeModalButtons = document.querySelectorAll('.close-modal');
    
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });

    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });
}

// تهيئة جميع الوظائف عند تحميل الصفحة
window.onload = function() {
    setupAgeModals();
    setupModalClosers();
};