// ==================== GLOBAL STATE ====================
let currentUser = null;
let currentCity = 'Москва';

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeSite();
});

function initializeSite() {
    try {
        // Verify theme is applied
        const appliedTheme = document.documentElement.getAttribute('data-theme');
        const savedTheme = localStorage.getItem('theme');
        if (!appliedTheme && savedTheme) {
            applyTheme(savedTheme);
        }
        
        // Show splash screen
        setTimeout(() => {
            document.getElementById('splashScreen')?.classList.add('active');
        }, 100);
        
        // Check cookies consent
        if (!localStorage.getItem('cookiesAccepted')) {
            setTimeout(() => {
                document.getElementById('cookieConsent')?.classList.add('active');
            }, 2000);
        }
        
        // Load user session
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            try {
                currentUser = JSON.parse(savedUser);
                updateUserUI();
            } catch (e) {
                localStorage.removeItem('currentUser');
            }
        }
        
        // Initialize smooth scrolling
        initSmoothScroll();
        
        // Initialize animations on scroll
        initScrollAnimations();
        
        // Initialize delivery calculator
        calculateDelivery();
        
        // Detect city (mock)
        detectCity();
        
        // Prevent zoom on double tap
        preventDoubleTapZoom();
    } catch (error) {
        console.error('Initialization error:', error);
    }
}

// ==================== SPLASH SCREEN ====================
function closeSplash() {
    try {
        const splash = document.getElementById('splashScreen');
        if (!splash) {
            console.warn('Splash screen element not found');
            return;
        }
        
        splash.classList.remove('active');
        
        // After animation completes, show city modal if needed
        setTimeout(() => {
            try {
                if (!localStorage.getItem('cityConfirmed')) {
                    const cityModal = document.getElementById('cityModal');
                    if (cityModal) {
                        cityModal.classList.add('active');
                    }
                }
            } catch (error) {
                console.error('Error showing city modal:', error);
            }
        }, 500);
    } catch (error) {
        console.error('Error closing splash screen:', error);
    }
}

// ==================== CITY DETECTION ====================
function detectCity() {
    try {
        const cities = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань'];
        currentCity = cities[Math.floor(Math.random() * cities.length)];
        
        const cityElement = document.getElementById('detectedCity');
        if (cityElement) {
            cityElement.textContent = currentCity;
        }
    } catch (error) {
        console.error('Error detecting city:', error);
        currentCity = 'Москва';
    }
}

function confirmCity() {
    try {
        localStorage.setItem('cityConfirmed', 'true');
        localStorage.setItem('userCity', currentCity);
        closeModal('cityModal');
    } catch (error) {
        console.error('Error confirming city:', error);
    }
}

function changeCity() {
    try {
        const newCity = prompt('Введите название вашего города:', currentCity);
        if (newCity && newCity.trim()) {
            currentCity = newCity.trim();
            
            const cityElement = document.getElementById('detectedCity');
            if (cityElement) {
                cityElement.textContent = currentCity;
            }
            
            localStorage.setItem('userCity', currentCity);
        }
    } catch (error) {
        console.error('Error changing city:', error);
    }
}

// ==================== COOKIES ====================
function acceptCookies() {
    try {
        localStorage.setItem('cookiesAccepted', 'true');
        
        const banner = document.getElementById('cookieConsent');
        if (banner) {
            banner.classList.remove('active');
        }
    } catch (error) {
        console.error('Error accepting cookies:', error);
    }
}

function declineCookies() {
    try {
        localStorage.setItem('cookiesAccepted', 'false');
        
        const banner = document.getElementById('cookieConsent');
        if (banner) {
            banner.classList.remove('active');
        }
        
        showNotification('Некоторые функции сайта могут быть недоступны без cookies', 'info');
    } catch (error) {
        console.error('Error declining cookies:', error);
    }
}

function manageCookies() {
    try {
        const cookiesAccepted = localStorage.getItem('cookiesAccepted') === 'true';
        showNotification(
            'Управление cookies:\n' +
            '✓ Необходимые: Включены\n' +
            '○ Аналитические: ' + (cookiesAccepted ? 'Включены' : 'Отключены') + '\n' +
            '○ Маркетинг: Отключены',
            'info'
        );
    } catch (error) {
        console.error('Error managing cookies:', error);
    }
}

// ==================== MODAL MANAGEMENT ====================
function closeModal(modalId) {
    try {
        if (!modalId) {
            console.warn('Modal ID not provided');
            return false;
        }
        
        const modal = document.getElementById(modalId);
        if (!modal) {
            console.warn(`Modal not found: ${modalId}`);
            return false;
        }
        
        modal.classList.remove('active');
        return true;
    } catch (error) {
        console.error(`Error closing modal ${modalId}:`, error);
        return false;
    }
}

function openAuthModal() {
    try {
        const modal = document.getElementById('authModal');
        if (!modal) {
            console.error('Auth modal not found');
            return false;
        }
        modal.classList.add('active');
        return true;
    } catch (error) {
        console.error('Error opening auth modal:', error);
        return false;
    }
}

function closeAuthModal() {
    return closeModal('authModal');
}

function openSettings() {
    try {
        const modal = document.getElementById('settingsModal');
        if (!modal) {
            console.error('Settings modal not found');
            return false;
        }
        
        modal.classList.add('active');
        
        // Show profile section if user is logged in
        const profileSection = document.getElementById('accountProfileSection');
        if (profileSection && currentUser) {
            profileSection.style.display = 'block';
            updateProfileStatus();
        }
        
        return true;
    } catch (error) {
        console.error('Error opening settings:', error);
        return false;
    }
}

function closeSettings() {
    return closeModal('settingsModal');
}

// ==================== NAVIGATION ====================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
        return; // Fallback for older browsers
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.product-card, .info-card, .contact-card, .stat-card, .feature-item').forEach(el => {
        observer.observe(el);
    });
}

// ==================== DELIVERY CALCULATOR ====================
function calculateDelivery() {
    const tonsInput = document.getElementById('calcTons');
    const tons = parseFloat(tonsInput?.value) || 1;
    
    // Validate input
    if (tons < 1) {
        tonsInput.value = 1;
    }
    
    const pricePerTon = 11000;
    const baseDelivery = 5000;
    const deliveryPerTon = 2000;
    
    const productCost = tons * pricePerTon;
    const deliveryCost = Math.min(baseDelivery + Math.max(0, (tons - 1) * deliveryPerTon), 15000);
    const total = productCost + deliveryCost;
    
    if (document.getElementById('calcProduct')) {
        document.getElementById('calcProduct').textContent = productCost.toLocaleString('ru-RU') + '₽';
        document.getElementById('calcDelivery').textContent = '~' + deliveryCost.toLocaleString('ru-RU') + '₽';
        document.getElementById('calcTotal').textContent = total.toLocaleString('ru-RU') + '₽';
    }
}

// ==================== PRODUCT ORDERING ====================
function orderProduct(productType) {
    if (!currentUser) {
        showNotification('Пожалуйста, войдите в аккаунт для оформления заказа', 'error');
        openAuthModal();
        return;
    }
    
    const products = {
        cow: { name: 'Коровий навоз', price: 11000 },
        premium: { name: 'Премиум перегной', price: 15000 },
        horse: { name: 'Конский навоз', price: 13000 }
    };
    
    const product = products[productType];
    if (product) {
        showNotification(`Заказ "${product.name}" оформлен! Мы свяжемся с вами вскоре.`, 'success');
    }
}

function orderWithCalc() {
    if (!currentUser) {
        alert('Пожалуйста, войдите в аккаунт для оформления заказа');
        openAuthModal();
        return;
    }
    
    const tons = parseFloat(document.getElementById('calcTons').value);
    const city = document.getElementById('calcCity').value.trim();
    const total = document.getElementById('calcTotal').textContent;
    
    if (!city) {
        showNotification('Пожалуйста, укажите город доставки', 'error');
        return;
    }
    
    if (!tons || tons < 1) {
        showNotification('Пожалуйста, укажите корректное количество тонн', 'error');
        return;
    }
    
    showNotification(`Заказ оформлен на ${tons} тонн для города ${city}`, 'success');
}

// ==================== USER MANAGEMENT ====================
function updateUserUI() {
    if (currentUser) {
        const loginBtn = document.querySelector('.header-actions .btn-primary');
        if (loginBtn) {
            loginBtn.textContent = currentUser.email.length > 18 ? currentUser.email.substring(0, 15) + '...' : currentUser.email;
            loginBtn.onclick = () => {
                openSettings();
            };
        }
    }
}

// Open settings modal with profile info
function openSettings() {
    const modal = document.getElementById('settingsModal');
    if (!modal) return;
    
    modal.classList.add('active');
    
    // Show profile section if user is logged in
    const profileSection = document.getElementById('accountProfileSection');
    if (profileSection && currentUser) {
        profileSection.style.display = 'block';
        updateProfileStatus();
    }
}

// Update profile status display
function updateProfileStatus() {
    if (!currentUser) return;
    
    try {
        // Format dates
        const createdDate = new Date(currentUser.createdAt);
        const lastLoginDate = currentUser.lastLogin ? new Date(currentUser.lastLogin) : null;
        
        // Update profile fields
        const emailEl = document.getElementById('statusEmail');
        const createdEl = document.getElementById('statusCreated');
        const lastLoginEl = document.getElementById('statusLastLogin');
        const ordersEl = document.getElementById('statusOrders');
        
        if (emailEl) emailEl.textContent = currentUser.email;
        if (createdEl) createdEl.textContent = createdDate.toLocaleDateString('ru-RU');
        if (lastLoginEl) {
            lastLoginEl.textContent = lastLoginDate 
                ? lastLoginDate.toLocaleDateString('ru-RU') + ' ' + lastLoginDate.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
                : 'Это первый вход';
        }
        if (ordersEl) ordersEl.textContent = (currentUser.orders?.length || 0);
    } catch (error) {
        console.error('Error updating profile status:', error);
    }
}

function closeSettings() {
    const modal = document.getElementById('settingsModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function exportData() {
    if (!currentUser) {
        showNotification('Войдите в аккаунт для экспорта данных', 'error');
        return;
    }
    
    try {
        const data = JSON.stringify(currentUser, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `novoz-m-data-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showNotification('Данные успешно скачаны', 'success');
    } catch (error) {
        showNotification('Ошибка при экспорте данных', 'error');
    }
}

function deleteAccount() {
    if (!currentUser) {
        showNotification('Вы не авторизованы', 'error');
        return;
    }
    
    const confirmation = confirm('Вы уверены, что хотите удалить аккаунт?\n\nЭто действие необратимо!');
    if (confirmation) {
        const finalConfirmation = prompt('Введите "УДАЛИТЬ" для подтверждения:');
        if (finalConfirmation === 'УДАЛИТЬ') {
            try {
                // Get all users and remove current user
                const users = getAllUsers();
                const filteredUsers = users.filter(u => u.email !== currentUser.email);
                saveUsers(filteredUsers);
                
                // Clear current user
                currentUser = null;
                localStorage.removeItem('currentUser');
                
                updateUserUI();
                closeSettings();
                showNotification('Аккаунт успешно удален', 'success');
            } catch (error) {
                console.error('Delete account error:', error);
                showNotification('Ошибка при удалении аккаунта', 'error');
            }
        }
    }
}
            currentUser = null;
            alert('Аккаунт успешно удален');
            location.reload();
        }
    }
}

// ==================== UTILITY FUNCTIONS ====================
function showNotification(message, type = 'info') {
    // Remove previous notifications of same type if necessary
    const existingNotifications = document.querySelectorAll(`.notification-${type}`);
    existingNotifications.forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.setAttribute('role', 'alert');
    notification.textContent = message;
    
    // Set colors based on type
    let bgColor = 'var(--bg-card)';
    let borderColor = 'var(--border)';
    
    if (type === 'success') {
        borderColor = '#4CAF50';
    } else if (type === 'error') {
        borderColor = '#f44336';
    }
    
    notification.style.cssText = `
        position: fixed;
        top: 1.5rem;
        right: 1rem;
        padding: 1rem 1.5rem;
        background: var(--bg-card);
        border: 2px solid ${borderColor};
        border-radius: var(--radius-md);
        box-shadow: 0 10px 30px var(--shadow-lg);
        z-index: 10001;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}