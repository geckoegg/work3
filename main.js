document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('preorderForm');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const phoneError = document.getElementById('phoneError');
    const emailError = document.getElementById('emailError');
    const orderDateInput = document.getElementById('orderDate');

    // 預設訂購日期為今天
    const today = new Date().toISOString().split('T')[0];
    orderDateInput.value = today;

    const validatePhone = (phone) => {
        const phoneRegex = /^09\d{8}$/;
        return phoneRegex.test(phone);
    };

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // 驗證電話
        if (!validatePhone(phoneInput.value)) {
            phoneInput.classList.add('invalid');
            phoneError.style.display = 'block';
            isValid = false;
        } else {
            phoneInput.classList.remove('invalid');
            phoneError.style.display = 'none';
        }

        // 驗證 Email
        if (!validateEmail(emailInput.value)) {
            emailInput.classList.add('invalid');
            emailError.style.display = 'block';
            isValid = false;
        } else {
            emailInput.classList.remove('invalid');
            emailError.style.display = 'none';
        }

        if (isValid) {
            // 模擬提交成功
            const btn = document.getElementById('submitBtn');
            const originalText = btn.innerText;
            btn.innerText = '提交中...';
            btn.disabled = true;

            setTimeout(() => {
                alert('預購表單提交成功！我們將儘快與您聯繫。');
                btn.innerText = originalText;
                btn.disabled = false;
                form.reset();
                orderDateInput.value = today;
            }, 1500);
        }
    });

    // 即時驗證取消錯誤提示
    phoneInput.addEventListener('input', () => {
        if (validatePhone(phoneInput.value)) {
            phoneInput.classList.remove('invalid');
            phoneError.style.display = 'none';
        }
    });

    emailInput.addEventListener('input', () => {
        if (validateEmail(emailInput.value)) {
            emailInput.classList.remove('invalid');
            emailError.style.display = 'none';
        }
    });
});
