// ========================================
// SMART STUDENT MANAGEMENT SYSTEM - LOGIN.JS
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const emailInput = document.getElementById('email');
    const errorMessage = document.getElementById('errorMessage');
    const submitBtn = document.getElementById('submitBtn');

    // Password visibility toggle
    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            togglePassword.innerHTML = type === 'password' ? '<span class="eye-icon">👁️</span>' : '<span class="eye-icon">👁️‍🗨️</span>';
        });
    }

    // Form validation
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const role = document.getElementById('role').value;
        const email = emailInput.value.trim();
        const password = passwordInput.value;

        // Reset error message
        errorMessage.style.display = 'none';
        errorMessage.textContent = '';

        // Validation
        if (!role) {
            showError('Please select a role');
            return;
        }

        if (!email) {
            showError('Please enter your email or roll number');
            return;
        }

        if (!isValidEmail(email) && !isValidRollNumber(email)) {
            showError('Please enter a valid email or roll number');
            return;
        }

        if (!password) {
            showError('Please enter your password');
            return;
        }

        if (password.length < 6) {
            showError('Password must be at least 6 characters');
            return;
        }

        // Simulate login (without backend)
        simulateLogin(role, email, password);
    });

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function isValidRollNumber(rollNumber) {
        // Example: CS001, ECE002, etc.
        const rollRegex = /^[A-Z]{2,3}\d{3,4}$/i;
        return rollRegex.test(rollNumber);
    }

    function simulateLogin(role, email, password) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Logging in...';

        // Simulate API delay
        setTimeout(() => {
            // Store user data in localStorage (for demo purposes)
            const userData = {
                role: role,
                email: email,
                name: getNameFromEmail(email),
                loginTime: new Date().toISOString()
            };

            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('authToken', 'demo_token_' + Math.random().toString(36).substr(2, 9));

            // Show success message and redirect
            showSuccessMessage('Login successful! Redirecting...');
            
            setTimeout(() => {
                // Redirect to appropriate dashboard
                if (role === 'student') {
                    window.location.href = 'dashboard.html';
                } else if (role === 'faculty') {
                    window.location.href = 'faculty-dashboard.html';
                } else if (role === 'admin') {
                    window.location.href = 'admin-dashboard.html';
                }
            }, 1500);
        }, 1000);
    }

    function showSuccessMessage(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.textContent = message;
        loginForm.insertBefore(successDiv, loginForm.firstChild);
    }

    function getNameFromEmail(email) {
        // Extract name from email (e.g., "john.doe" from "john.doe@example.com")
        return email.split('@')[0].replace(/[.-]/g, ' ').toUpperCase();
    }

    // Remember me functionality
    const rememberCheckbox = document.getElementById('remember');
    const savedEmail = localStorage.getItem('savedEmail');
    
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberCheckbox.checked = true;
    }

    rememberCheckbox.addEventListener('change', () => {
        if (rememberCheckbox.checked) {
            localStorage.setItem('savedEmail', emailInput.value);
        } else {
            localStorage.removeItem('savedEmail');
        }
    });

    emailInput.addEventListener('change', () => {
        if (rememberCheckbox.checked) {
            localStorage.setItem('savedEmail', emailInput.value);
        }
    });
});
