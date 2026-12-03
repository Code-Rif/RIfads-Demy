// ===== AUTHENTICATION SYSTEM =====
// WARNING: This uses localStorage for DEMO purposes only
// For PRODUCTION, use a proper backend with:
// - Password hashing (bcrypt)
// - JWT tokens
// - Secure database (MongoDB, PostgreSQL, MySQL)
// - HTTPS encryption

// Initialize users array from localStorage
function getUsers() {
    try { const users = localStorage.getItem('learnhub_users'); return users ? JSON.parse(users) : []; } catch (e) { return []; }
}

function saveUsers(users) {
    localStorage.setItem('learnhub_users', JSON.stringify(users));
}

function getCurrentUser() {
    try { const user = localStorage.getItem('learnhub_current_user'); return user ? JSON.parse(user) : null; } catch (e) { return null; }
}

function setCurrentUser(user) {
    localStorage.setItem('learnhub_current_user', JSON.stringify(user));
}

// Inline form errors (B4): auth messages render inside the modal instead
// of native pop-up dialogs. Success needs no pop-up — the header UI changes
// to the logged-in state, which is the confirmation.
function showAuthError(form, message) {
    const errorEl = form.querySelector('.auth-error');
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('is-visible');
    }
}

function clearAuthError(form) {
    const errorEl = form ? form.querySelector('.auth-error') : null;
    if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('is-visible');
    }
}

function logout() {
    localStorage.removeItem('learnhub_current_user');
    updateAuthUI();
}

// Update UI based on authentication state
function updateAuthUI() {
    const currentUser = getCurrentUser();
    const authButtons = document.querySelector('.auth-buttons');
    
    if (currentUser) {
        authButtons.innerHTML = `
            <div class="auth-user">
                <span class="auth-user-name">👋 ${currentUser.name}</span>
                <button class="btn-login" data-action="logout">Logout</button>
            </div>
        `;
    } else {
        authButtons.innerHTML = `
            <button class="btn-login" data-action="open-modal" data-modal="login">Login</button>
            <button class="btn-signup" data-action="open-modal" data-modal="signup">Sign Up</button>
        `;
    }
}

// Modal Functions
function openModal(type) {
    const modal = document.getElementById(type + 'Modal');
    if (!modal) return;
    clearAuthError(modal.querySelector('form'));
    modal.classList.add('active');
}

function closeModal(type) {
    const modal = document.getElementById(type + 'Modal');
    modal.classList.remove('active');
}

function switchModal(from, to) {
    closeModal(from);
    setTimeout(() => openModal(to), 200);
}

// Close modal when clicking outside
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});

// Form Handlers
function handleLogin(event) {
    event.preventDefault();
    
    const email = event.target.querySelector('input[type="email"]').value.trim();
    const password = event.target.querySelector('input[type="password"]').value;

    // Validation
    if (!email || !password) {
        showAuthError(event.target, '⚠️ Please fill in all fields');
        return;
    }

    // Check if user exists
    const users = getUsers();
    const user = users.find(u => u.email === email);

    if (!user) {
        showAuthError(event.target, '❌ User not found. Please sign up first.');
        return;
    }

    // Check password (WARNING: Not secure in production!)
    if (user.password !== password) {
        showAuthError(event.target, '❌ Incorrect password. Please try again.');
        return;
    }

    // Success - login user
    setCurrentUser({
        name: user.name,
        email: user.email
    });

    closeModal('login');
    updateAuthUI();
    event.target.reset();
}

function handleSignup(event) {
    event.preventDefault();
    
    const name = event.target.querySelector('input[type="text"]').value.trim();
    const email = event.target.querySelector('input[type="email"]').value.trim();
    const password = event.target.querySelector('input[type="password"]').value;

    // Validation
    if (!name || !email || !password) {
        showAuthError(event.target, '⚠️ Please fill in all fields');
        return;
    }

    if (password.length < 6) {
        showAuthError(event.target, '⚠️ Password must be at least 6 characters long');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showAuthError(event.target, '⚠️ Please enter a valid email address');
        return;
    }

    // Check if user already exists
    const users = getUsers();
    if (users.find(u => u.email === email)) {
        showAuthError(event.target, '❌ This email is already registered. Please login instead.');
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password, // WARNING: Never store plain passwords in production!
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    // Auto-login after signup
    setCurrentUser({
        name: newUser.name,
        email: newUser.email
    });

    closeModal('signup');
    updateAuthUI();
    event.target.reset();
}

document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;
    const actions = {
        'open-modal': () => openModal(trigger.dataset.modal),
        'close-modal': () => closeModal(trigger.dataset.modal),
        'switch-modal': () => switchModal(trigger.dataset.from, trigger.dataset.to),
        'navigate': () => { location.href = trigger.dataset.href; },
        'logout': logout
    };
    if (actions[trigger.dataset.action]) actions[trigger.dataset.action]();
});

document.addEventListener('submit', event => {
    const form = event.target.closest('[data-form]');
    if (!form) return;
    if (form.dataset.form === 'login') handleLogin(event);
    if (form.dataset.form === 'signup') handleSignup(event);
});

document.addEventListener('keydown', event => {
    const trigger = event.target.closest('[data-action="navigate"]');
    if (trigger && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        location.href = trigger.dataset.href;
    }
});

// Initialize UI on page load
document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
});
