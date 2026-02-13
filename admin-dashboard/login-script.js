// Login Script

// Switch between admin and user tabs
function switchTab(tab) {
    const adminForm = document.getElementById('admin-login');
    const userForm = document.getElementById('user-login');
    const tabs = document.querySelectorAll('.login-tab');

    tabs.forEach(t => t.classList.remove('active'));

    if (tab === 'admin') {
        adminForm.classList.add('active');
        userForm.classList.remove('active');
        tabs[0].classList.add('active');
    } else {
        userForm.classList.add('active');
        adminForm.classList.remove('active');
        tabs[1].classList.add('active');
    }
}

// Handle admin login
function handleAdminLogin(event) {
    event.preventDefault();

    const email = document.getElementById('admin-email').value;
    const password = document.getElementById('admin-password').value;
    const remember = document.getElementById('admin-remember').checked;

    // Demo credentials validation
    if (email === 'admin@test.com' && password === 'admin123') {
        // Store login info
        const loginData = {
            email: email,
            role: 'admin',
            loginTime: new Date().toISOString()
        };

        localStorage.setItem('currentUser', JSON.stringify(loginData));
        
        if (remember) {
            localStorage.setItem('rememberAdmin', JSON.stringify({
                email: email,
                role: 'admin'
            }));
        }

        // Show success message
        showNotification('Login successful! Redirecting to dashboard...', 'success');

        // Redirect after delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        showNotification('Invalid admin credentials. Try: admin@test.com / admin123', 'error');
    }
}

// Handle user login
function handleUserLogin(event) {
    event.preventDefault();

    const email = document.getElementById('user-email').value;
    const password = document.getElementById('user-password').value;
    const remember = document.getElementById('user-remember').checked;

    // Demo credentials validation
    if (email === 'user@test.com' && password === 'user123') {
        // Store login info
        const loginData = {
            email: email,
            role: 'student',
            loginTime: new Date().toISOString(),
            name: 'Student User'
        };

        localStorage.setItem('currentUser', JSON.stringify(loginData));
        localStorage.setItem('userRole', 'student');
        console.log('Student login successful:', loginData);

        if (remember) {
            localStorage.setItem('rememberUser', JSON.stringify({
                email: email,
                role: 'student'
            }));
        }

        // Show success message
        showNotification('Login successful! Redirecting to student dashboard...', 'success');

        // Redirect immediately
        setTimeout(() => {
            console.log('Redirecting to user-dashboard.html');
            window.location.href = 'user-dashboard.html';
        }, 800);
    } else {
        showNotification('Invalid student credentials. Try: user@test.com / user123', 'error');
    }
}

// Toggle signup (placeholder for signup functionality)
function toggleSignup() {
    alert('Signup functionality coming soon!');
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#48bb78' : '#ff6b6b'};
        color: white;
        border-radius: 8px;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        animation: slideInRight 0.4s ease-out;
        z-index: 1000;
    `;

    document.body.appendChild(notification);

    // Auto remove notification
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease-in forwards';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Check if user is already logged in
window.addEventListener('DOMContentLoaded', function() {
    try {
        const currentUser = localStorage.getItem('currentUser');
        const userRole = localStorage.getItem('userRole');
        
        if (currentUser) {
            const user = JSON.parse(currentUser);
            showNotification(`Already logged in as ${user.email}`, 'success');
            
            if (user.role === 'admin') {
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else if (userRole === 'student' || user.role === 'student' || user.role === 'user') {
                setTimeout(() => {
                    window.location.href = 'user-dashboard.html';
                }, 1000);
            }
        }
    } catch (error) {
        console.error('Error checking login status:', error);
    }

    // Check for remembered login
    const rememberAdmin = localStorage.getItem('rememberAdmin');
    const rememberUser = localStorage.getItem('rememberUser');

    if (rememberAdmin) {
        const admin = JSON.parse(rememberAdmin);
        document.getElementById('admin-email').value = admin.email;
        document.getElementById('admin-remember').checked = true;
    }

    if (rememberUser) {
        const user = JSON.parse(rememberUser);
        document.getElementById('user-email').value = user.email;
        document.getElementById('user-remember').checked = true;
    }
});

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);
