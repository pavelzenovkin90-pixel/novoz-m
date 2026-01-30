// ==================== THEME MANAGEMENT (PREMIUM EDITION) ====================

// Theme constants
const THEMES = {
    LIGHT: 'light',
    DARK: 'dark',
    AUTO: 'auto'
};

const THEME_NAMES = {
    light: 'Светлая',
    dark: 'Тёмная',
    auto: 'Системная'
};

// Safe localStorage getter
function getCurrentTheme() {
    try {
        const saved = localStorage.getItem('theme');
        return saved && Object.values(THEMES).includes(saved) ? saved : THEMES.DARK;
    } catch (error) {
        console.warn('LocalStorage read error:', error);
        return THEMES.DARK;
    }
}

// Safe localStorage setter
function saveTheme(theme) {
    try {
        if (Object.values(THEMES).includes(theme)) {
            localStorage.setItem('theme', theme);
            return true;
        }
    } catch (error) {
        console.warn('LocalStorage save error:', error);
    }
    return false;
}

// Get effective theme (resolve 'auto' mode)
function getEffectiveTheme(theme) {
    if (theme === THEMES.AUTO) {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        return prefersDark ? THEMES.DARK : THEMES.LIGHT;
    }
    return theme;
}

// Apply theme to DOM
function applyThemeToDOM(theme) {
    try {
        const effectiveTheme = getEffectiveTheme(theme);
        
        // Apply to html element
        if (document.documentElement) {
            document.documentElement.setAttribute('data-theme', effectiveTheme);
            document.documentElement.style.colorScheme = effectiveTheme;
        }
        
        // Apply to body as fallback
        if (document.body) {
            document.body.setAttribute('data-theme', effectiveTheme);
        }
        
        // Force CSS recalculation
        if (window.getComputedStyle) {
            void document.documentElement.offsetHeight;
        }
        
        return true;
    } catch (error) {
        console.error('Apply theme to DOM error:', error);
        return false;
    }
}

// Update theme buttons UI
function updateThemeButtonsUI(theme) {
    try {
        const buttons = document.querySelectorAll('.theme-btn');
        
        if (!buttons || buttons.length === 0) {
            return false;
        }
        
        buttons.forEach(btn => {
            try {
                btn.classList.remove('active');
                if (btn.dataset && btn.dataset.theme === theme) {
                    btn.classList.add('active');
                }
            } catch (e) {
                console.warn('Button update error:', e);
            }
        });
        
        return true;
    } catch (error) {
        console.error('Update buttons error:', error);
        return false;
    }
}

// Apply theme (main function)
function applyTheme(theme) {
    try {
        // Validate theme
        if (!Object.values(THEMES).includes(theme)) {
            theme = THEMES.DARK;
        }
        
        // Apply to DOM
        applyThemeToDOM(theme);
        
        // Update buttons
        updateThemeButtonsUI(theme);
        
        return true;
    } catch (error) {
        console.error('Apply theme error:', error);
        return false;
    }
}

// Set theme (user action)
function setTheme(theme) {
    try {
        // Validate
        if (!Object.values(THEMES).includes(theme)) {
            return false;
        }
        
        // Save to localStorage
        saveTheme(theme);
        
        // Apply theme
        applyTheme(theme);
        
        // Show notification if available
        if (typeof showNotification === 'function') {
            showNotification(`Тема: ${THEME_NAMES[theme]}`, 'success');
        }
        
        return true;
    } catch (error) {
        console.error('Set theme error:', error);
        return false;
    }
}

// Initialize theme
function initTheme() {
    try {
        const theme = getCurrentTheme();
        applyTheme(theme);
        setupSystemThemeListener();
    } catch (error) {
        console.error('Init theme error:', error);
        applyThemeToDOM(THEMES.DARK);
    }
}

// Setup system theme change listener
function setupSystemThemeListener() {
    try {
        if (!window.matchMedia) {
            return;
        }
        
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handler = () => {
            try {
                const currentTheme = getCurrentTheme();
                if (currentTheme === THEMES.AUTO) {
                    applyTheme(THEMES.AUTO);
                }
            } catch (error) {
                console.warn('System theme change error:', error);
            }
        };
        
        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener('change', handler);
        } else if (mediaQuery.addListener) {
            mediaQuery.addListener(handler);
        }
    } catch (error) {
        console.warn('System theme listener error:', error);
    }
}

// Early initialization for instant theme application
(function earlyInit() {
    try {
        const theme = getCurrentTheme();
        applyThemeToDOM(theme);
    } catch (error) {
        console.warn('Early initialization error:', error);
    }
})();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
    });
} else {
    initTheme();
}