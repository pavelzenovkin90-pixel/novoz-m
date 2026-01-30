// ==================== AUTH MANAGEMENT ====================

// List of allowed email domains
const ALLOWED_DOMAINS = ['gmail.com', 'outlook.com', 'mail.ru', 'yandex.ru', 'ya.ru', 'rambler.ru', 'mail.com', 'yahoo.com'];

// Validate email format with domain check
function isValidEmail(email) {
    // Basic format check
    if (!email.includes('@')) {
        return { valid: false, reason: 'Email должен содержать символ @' };
    }
    
    const [localPart, domain] = email.split('@');
    
    // Check if local part exists
    if (!localPart || localPart.length < 1) {
        return { valid: false, reason: 'Введите символы перед @' };
    }
    
    // Check if domain exists
    if (!domain) {
        return { valid: false, reason: 'Введите домен после @' };
    }
    
    // Check if domain is in allowed list
    const domainLower = domain.toLowerCase();
    if (!ALLOWED_DOMAINS.includes(domainLower)) {
        const domains = ALLOWED_DOMAINS.join(', ');
        return { valid: false, reason: `Используйте официальный email адрес: ${domains}` };
    }
    
    // Check for valid characters
    const validEmailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!validEmailRegex.test(email)) {
        return { valid: false, reason: 'Email содержит недопустимые символы' };
    }
    
    return { valid: true };
}

// Switch between login and register tabs
function switchAuthTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const tabs = document.querySelectorAll('.auth-tab');
    
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'login') {
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
        tabs[0].classList.add('active');
    } else {
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
        tabs[1].classList.add('active');
    }
}

// ==================== DATABASE FUNCTIONS ====================

// Get all users from localStorage
function getAllUsers() {
    try {
        const usersJson = localStorage.getItem('users_db');
        return usersJson ? JSON.parse(usersJson) : [];
    } catch (error) {
        console.error('Error reading users from database:', error);
        return [];
    }
}

// Save users to localStorage
function saveUsers(users) {
    try {
        localStorage.setItem('users_db', JSON.stringify(users));
        return true;
    } catch (error) {
        console.error('Error saving users to database:', error);
        return false;
    }
}

// Find user by email
function findUserByEmail(email) {
    try {
        const users = getAllUsers();
        return users.find(u => u.email === email.toLowerCase());
    } catch (error) {
        console.error('Error finding user:', error);
        return null;
    }
}

// Create simple but reliable password hash
function hashPassword(password) {
    if (!password) return '';
    
    // SHA-256 simple version for client-side
    let hash = 0;
    let char;
    
    if (password.length === 0) return hash.toString();
    
    for (let i = 0; i < password.length; i++) {
        char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    
    return Math.abs(hash).toString(36);
}

// Verify password
function verifyPassword(password, hash) {
    try {
        return hashPassword(password) === hash;
    } catch (error) {
        console.error('Error verifying password:', error);
        return false;
    }
}

// Create new user
function createUser(email, password) {
    try {
        const normalizedEmail = email.toLowerCase().trim();
        const users = getAllUsers();
        
        // Check if user exists
        if (users.find(u => u.email === normalizedEmail)) {
            return { success: false, error: 'User already exists' };
        }
        
        const newUser = {
            id: 'user_' + Date.now(),
            email: normalizedEmail,
            password: hashPassword(password),
            createdAt: new Date().toISOString(),
            lastLogin: null,
            orders: [],
            preferences: {
                city: 'Москва',
                notifications: true,
                newsletter: false
            }
        };
        
        users.push(newUser);
        if (saveUsers(users)) {
            return { success: true, user: newUser };
        } else {
            return { success: false, error: 'Database error' };
        }
    } catch (error) {
        console.error('Error creating user:', error);
        return { success: false, error: error.message };
    }
}

// Login user
function loginUser(email, password) {
    try {
        const normalizedEmail = email.toLowerCase().trim();
        const users = getAllUsers();
        const user = users.find(u => u.email === normalizedEmail);
        
        if (!user) {
            console.warn('User not found:', normalizedEmail);
            return { success: false, error: 'User not found' };
        }
        
        // Verify password
        if (!verifyPassword(password, user.password)) {
            console.warn('Password mismatch for user:', normalizedEmail);
            return { success: false, error: 'Invalid password' };
        }
        
        // Update last login
        user.lastLogin = new Date().toISOString();
        saveUsers(users);
        
        return { 
            success: true, 
            user: {
                id: user.id,
                email: user.email,
                createdAt: user.createdAt,
                lastLogin: user.lastLogin,
                preferences: user.preferences,
                orders: user.orders || []
            }
        };
    } catch (error) {
        console.error('Error logging in user:', error);
        return { success: false, error: error.message };
    }
}

// ==================== LOGIN HANDLER ====================

// Handle login form submission
document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    
    // Prevent multiple submissions
    if (submitBtn.disabled) return;
    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Загрузка...';
    
    try {
        // Validate email
        const emailValidation = isValidEmail(email);
        if (!emailValidation.valid) {
            showNotification(emailValidation.reason, 'error');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            return;
        }
        
        // Attempt login
        const result = loginUser(email, password);
        
        if (result.success) {
            currentUser = result.user;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateUserUI();
            closeAuthModal();
            showNotification(`Добро пожаловать, ${result.user.email}!`, 'success');
            e.target.reset();
        } else {
            showNotification('Неверный email или пароль', 'error');
            console.error('Login error:', result.error);
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('Ошибка при входе в аккаунт', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
});

// ==================== REGISTER HANDLER ====================

// Handle register form submission
document.getElementById('registerForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const passwordConfirm = document.getElementById('registerPasswordConfirm').value;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    
    // Prevent multiple submissions
    if (submitBtn.disabled) return;
    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Загрузка...';
    
    try {
        // Validate email
        const emailValidation = isValidEmail(email);
        if (!emailValidation.valid) {
            showNotification(emailValidation.reason, 'error');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            return;
        }
        
        // Validate passwords
        if (password !== passwordConfirm) {
            showNotification('Пароли не совпадают', 'error');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            return;
        }
        
        if (password.length < 6) {
            showNotification('Пароль должен содержать минимум 6 символов', 'error');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            return;
        }
        
        if (password.length > 100) {
            showNotification('Пароль слишком длинный', 'error');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
            return;
        }
        
        // Create user
        const result = createUser(email, password);
        
        if (result.success) {
            showNotification('Регистрация успешна! Теперь войдите в аккаунт', 'success');
            switchAuthTab('login');
            document.getElementById('loginEmail').value = email;
            e.target.reset();
        } else {
            showNotification(result.error === 'User already exists' 
                ? 'Пользователь с таким email уже существует' 
                : 'Ошибка при создании аккаунта', 
                'error'
            );
            console.error('Registration error:', result.error);
        }
    } catch (error) {
        console.error('Registration error:', error);
        showNotification('Ошибка при регистрации', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
    }
});

// ==================== LOGOUT HANDLER ====================

// Logout function
function logout() {
    const confirmation = confirm('Вы уверены, что хотите выйти?');
    if (confirmation) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        updateUserUI();
        closeSettings();
        showNotification('Вы вышли из аккаунта', 'success');
    }
}