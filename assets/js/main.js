// ===== THEME TOGGLE (Dark/Light Mode) =====
document.addEventListener('DOMContentLoaded', function() {
    // Lấy theme từ localStorage hoặc mặc định là 'light'
    const savedTheme = localStorage.getItem('theme') || 'light';
    const html = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleMobile = document.getElementById('themeToggleMobile');
    const themeIcon = document.getElementById('themeIcon');
    const themeIconMobile = document.getElementById('themeIconMobile');

    // Áp dụng theme đã lưu
    html.setAttribute('data-bs-theme', savedTheme);
    updateThemeIcon(savedTheme);

    // Xử lý sự kiện click cho nút theme toggle (desktop)
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Xử lý sự kiện click cho nút theme toggle (mobile)
    if (themeToggleMobile) {
        themeToggleMobile.addEventListener('click', toggleTheme);
    }

    // Hàm chuyển đổi theme
    function toggleTheme() {
        const currentTheme = html.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    }

    // Cập nhật icon theme
    function updateThemeIcon(theme) {
        const iconClass = theme === 'light' ? 'fa-moon' : 'fa-sun';
        
        if (themeIcon) {
            themeIcon.className = `fas ${iconClass}`;
        }
        if (themeIconMobile) {
            themeIconMobile.className = `fas ${iconClass}`;
        }
    }

    // ===== TYPED TEXT EFFECT =====
    const typedTextElement = document.querySelector('.typed-text');
    if (typedTextElement) {
        const textArray = [
            'Sinh viên CNTT',
            '20 tuổi',
            'Đam mê công nghệ',
            'Web Developer',
            'Cyber Security'
            
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function typeText() {
            const currentText = textArray[textIndex];
            
            if (isDeleting) {
                typedTextElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typedTextElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentText.length) {
                // Dừng lại khi gõ xong
                isDeleting = true;
                typingSpeed = 2000; // Đợi 2s trước khi xóa
            } else if (isDeleting && charIndex === 0) {
                // Chuyển sang text tiếp theo
                isDeleting = false;
                textIndex = (textIndex + 1) % textArray.length;
                typingSpeed = 500; // Đợi 0.5s trước khi gõ text mới
            }

            setTimeout(typeText, typingSpeed);
        }

        typeText();
    }

    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }
    });

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // ===== ACTIVE NAV LINK ON SCROLL =====
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
