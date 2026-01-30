// ==================== THEME SYSTEM DIAGNOSTICS ====================

console.log('🔍 Theme System Diagnostics Started');

// 1. Check if theme.js loaded
console.log('✓ Debug script loaded');

// 2. Check localStorage
function checkLocalStorage() {
    try {
        localStorage.setItem('test', 'test');
        const test = localStorage.getItem('test');
        localStorage.removeItem('test');
        console.log('✓ LocalStorage available:', !!test);
        return true;
    } catch (error) {
        console.warn('⚠️ LocalStorage error:', error);
        return false;
    }
}

// 3. Check current theme value
function checkThemeValue() {
    const theme = localStorage.getItem('theme');
    console.log('📌 Saved theme:', theme || 'none (will use default "dark")');
}

// 4. Check DOM attribute
function checkDOMTheme() {
    const htmlTheme = document.documentElement.getAttribute('data-theme');
    const bodyTheme = document.body.getAttribute('data-theme');
    console.log('📌 HTML data-theme:', htmlTheme || 'not set');
    console.log('📌 Body data-theme:', bodyTheme || 'not set');
}

// 5. Check CSS variables
function checkCSSVariables() {
    const styles = getComputedStyle(document.documentElement);
    const bgPrimary = styles.getPropertyValue('--bg-primary').trim();
    const textPrimary = styles.getPropertyValue('--text-primary').trim();
    console.log('📌 CSS --bg-primary:', bgPrimary || 'not set');
    console.log('📌 CSS --text-primary:', textPrimary || 'not set');
}

// 6. Check matchMedia API
function checkMatchMedia() {
    const support = !!window.matchMedia;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    console.log('✓ matchMedia support:', support);
    console.log('📌 System prefers dark:', prefersDark);
}

// 7. Check theme functions
function checkThemeFunctions() {
    const hasSetTheme = typeof setTheme === 'function';
    const hasApplyTheme = typeof applyTheme === 'function';
    const hasGetCurrentTheme = typeof getCurrentTheme === 'function';
    console.log('✓ setTheme function:', hasSetTheme);
    console.log('✓ applyTheme function:', hasApplyTheme);
    console.log('✓ getCurrentTheme function:', hasGetCurrentTheme);
}

// 8. Check theme buttons
function checkThemeButtons() {
    const buttons = document.querySelectorAll('.theme-btn');
    console.log('📌 Theme buttons found:', buttons.length);
    buttons.forEach((btn, i) => {
        console.log(`  Button ${i+1}: data-theme="${btn.dataset.theme}", class="${btn.className}"`);
    });
}

// 9. Manual theme application test
function testThemeChange() {
    console.log('\n🧪 Testing theme change...');
    
    console.log('Applying dark theme...');
    setTheme('dark');
    setTimeout(() => {
        checkDOMTheme();
        checkCSSVariables();
    }, 100);
}

// Run diagnostics
function runDiagnostics() {
    console.log('\n========== FULL DIAGNOSTICS ==========\n');
    checkLocalStorage();
    checkThemeValue();
    checkDOMTheme();
    checkCSSVariables();
    checkMatchMedia();
    checkThemeFunctions();
    checkThemeButtons();
    console.log('\n=====================================\n');
}

// Wait for theme.js to load
setTimeout(() => {
    runDiagnostics();
    
    // Add listener for theme buttons
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            console.log(`🔄 Theme changed to: ${this.dataset.theme}`);
            setTimeout(() => {
                checkDOMTheme();
                checkCSSVariables();
            }, 150);
        });
    });
    
    console.log('✓ Diagnostic listeners attached');
}, 500);

// Export test function to console
window.themeTest = function(newTheme) {
    console.log(`\n🧪 Manual test: Setting theme to "${newTheme}"`);
    setTheme(newTheme);
    setTimeout(() => {
        console.log('After theme change:');
        checkDOMTheme();
        checkCSSVariables();
        checkThemeButtons();
    }, 150);
};

console.log('💡 Tip: Use window.themeTest("light|dark|auto") to test theme changes manually');
