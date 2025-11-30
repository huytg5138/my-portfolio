// ===== CONTACT FORM VALIDATION & SUBMISSION =====
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const submitText = document.getElementById('submitText');
    const submitSpinner = document.getElementById('submitSpinner');
    const successAlert = document.getElementById('successAlert');
    const errorAlert = document.getElementById('errorAlert');
    const errorMessage = document.getElementById('errorMessage');

    // ===== EMAILJS CONFIGURATION =====
    // Thay thế bằng thông tin EmailJS của bạn
    // Đăng ký tại: https://www.emailjs.com/
    const EMAILJS_PUBLIC_KEY = 'r5KJiMLxFRSv98hBv'; // Thay bằng Public Key của bạn
    const EMAILJS_SERVICE_ID = 'service_417ugkb'; // Thay bằng Service ID của bạn
    const EMAILJS_TEMPLATE_ID = 'template_2l2moxk'; // Thay bằng Template ID của bạn

    // Khởi tạo EmailJS
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    // ===== FORM VALIDATION =====
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();

        // Ẩn các alert trước đó
        successAlert.classList.add('d-none');
        errorAlert.classList.add('d-none');

        // Kiểm tra form validation
        if (!contactForm.checkValidity()) {
            contactForm.classList.add('was-validated');
            return;
        }

        // Form hợp lệ - Gửi email
        sendEmail();
    });

    // ===== SEND EMAIL FUNCTION =====
    function sendEmail() {
        // Hiển thị loading state
        submitBtn.disabled = true;
        submitText.textContent = 'Đang gửi...';
        submitSpinner.classList.remove('d-none');

        // Lấy dữ liệu từ form
        const formData = {
            from_name: document.getElementById('name').value,
            from_email: document.getElementById('email').value,
            phone: document.getElementById('phone').value || 'Không có',
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
            to_name: 'ProFile', // Tên người nhận
        };

        // Kiểm tra EmailJS đã được cấu hình chưa
        if (!EMAILJS_PUBLIC_KEY.includes('YOUR_')) {
            // Gửi email qua EmailJS
            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formData)
                .then(function(response) {
                    console.log('SUCCESS!', response.status, response.text);
                    handleSuccess();
                }, function(error) {
                    console.error('FAILED...', error);
                    handleError('Không thể gửi email. Vui lòng thử lại sau hoặc liên hệ trực tiếp qua email.');
                });
        } else {
            // Demo mode - Không có EmailJS configuration
            // Giả lập gửi email thành công sau 2 giây
            setTimeout(function() {
                handleSuccess();
                console.warn('EmailJS chưa được cấu hình. Đây là demo mode.');
                console.info('Để sử dụng tính năng gửi email, vui lòng:');
                console.info('1. Đăng ký tài khoản tại https://www.emailjs.com/');
                console.info('2. Tạo Email Service và Template');
                console.info('3. Thay thế EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID trong contact.js');
            }, 2000);
        }
    }

    // ===== HANDLE SUCCESS =====
    function handleSuccess() {
        // Reset form
        contactForm.reset();
        contactForm.classList.remove('was-validated');

        // Hiển thị thông báo thành công
        successAlert.classList.remove('d-none');
        
        // Scroll đến alert
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Reset button
        resetSubmitButton();

        // Tự động ẩn alert sau 5 giây
        setTimeout(function() {
            successAlert.classList.add('d-none');
        }, 5000);
    }

    // ===== HANDLE ERROR =====
    function handleError(message) {
        // Hiển thị thông báo lỗi
        errorMessage.textContent = message;
        errorAlert.classList.remove('d-none');
        
        // Scroll đến alert
        errorAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Reset button
        resetSubmitButton();
    }

    // ===== RESET SUBMIT BUTTON =====
    function resetSubmitButton() {
        submitBtn.disabled = false;
        submitText.textContent = 'Gửi tin nhắn';
        submitSpinner.classList.add('d-none');
    }

    // ===== REAL-TIME VALIDATION =====
    const inputs = contactForm.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (contactForm.classList.contains('was-validated')) {
                input.checkValidity();
            }
        });

        input.addEventListener('input', function() {
            if (contactForm.classList.contains('was-validated')) {
                if (input.checkValidity()) {
                    input.classList.remove('is-invalid');
                    input.classList.add('is-valid');
                } else {
                    input.classList.remove('is-valid');
                    input.classList.add('is-invalid');
                }
            }
        });
    });

    // ===== EMAIL VALIDATION =====
    const emailInput = document.getElementById('email');
    emailInput.addEventListener('input', function() {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(this.value) && this.value !== '') {
            this.setCustomValidity('Vui lòng nhập địa chỉ email hợp lệ.');
        } else {
            this.setCustomValidity('');
        }
    });

    // ===== PHONE VALIDATION (Optional) =====
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function() {
        // Chỉ cho phép số và một số ký tự đặc biệt
        this.value = this.value.replace(/[^0-9+\-\s()]/g, '');
    });

    // ===== SOCIAL LINKS HOVER EFFECT =====
    const socialLinks = document.querySelectorAll('.social-links-contact a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});
