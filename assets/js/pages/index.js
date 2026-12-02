// ===== AUTHENTICATION SYSTEM =====
// WARNING: This uses localStorage for DEMO purposes only
// For PRODUCTION, use a proper backend with:
// - Password hashing (bcrypt)
// - JWT tokens
// - Secure database (MongoDB, PostgreSQL, MySQL)
// - HTTPS encryption

// Initialize users array from localStorage
function getUsers() {
    const users = localStorage.getItem('learnhub_users');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('learnhub_users', JSON.stringify(users));
}

function getCurrentUser() {
    const user = localStorage.getItem('learnhub_current_user');
    return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
    localStorage.setItem('learnhub_current_user', JSON.stringify(user));
}

function logout() {
    localStorage.removeItem('learnhub_current_user');
    updateAuthUI();
    alert('You have been logged out successfully!');
}

// Update UI based on authentication state
function updateAuthUI() {
    const currentUser = getCurrentUser();
    const authButtons = document.querySelector('.auth-buttons');
    
    if (currentUser) {
        authButtons.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem;">
                <span style="color: #667eea; font-weight: 700;">👋 ${currentUser.name}</span>
                <button class="btn-login" onclick="logout()">Logout</button>
            </div>
        `;
    } else {
        authButtons.innerHTML = `
            <button class="btn-login" onclick="openModal('login')">Login</button>
            <button class="btn-signup" onclick="openModal('signup')">Sign Up</button>
        `;
    }
}

// Modal Functions
function openModal(type) {
    const modal = document.getElementById(type + 'Modal');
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
        alert('⚠️ Please fill in all fields');
        return;
    }

    // Check if user exists
    const users = getUsers();
    const user = users.find(u => u.email === email);

    if (!user) {
        alert('❌ User not found. Please sign up first.');
        return;
    }

    // Check password (WARNING: Not secure in production!)
    if (user.password !== password) {
        alert('❌ Incorrect password. Please try again.');
        return;
    }

    // Success - login user
    setCurrentUser({
        name: user.name,
        email: user.email
    });

    alert(`✅ Welcome back, ${user.name}!`);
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
        alert('⚠️ Please fill in all fields');
        return;
    }

    if (password.length < 6) {
        alert('⚠️ Password must be at least 6 characters long');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('⚠️ Please enter a valid email address');
        return;
    }

    // Check if user already exists
    const users = getUsers();
    if (users.find(u => u.email === email)) {
        alert('❌ This email is already registered. Please login instead.');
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

    alert(`✅ Account created successfully! Welcome, ${name}!`);
    closeModal('signup');
    updateAuthUI();
    event.target.reset();
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Initialize UI on page load
document.addEventListener('DOMContentLoaded', () => {
    updateAuthUI();
});
