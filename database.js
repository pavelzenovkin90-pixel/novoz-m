/**
 * DATABASE.JS - Система управления базой данных
 * 
 * Используется для хранения:
 * - users_db: Все пользователи с аккаунтами
 * - orders_db: История заказов
 * - preferences_db: Общие предпочтения сайта
 */

// ==================== DATABASE SCHEMA ====================

/**
 * User Schema:
 * {
 *   id: "user_1234567890",
 *   email: "user@gmail.com",
 *   password: "hash_of_password",
 *   createdAt: "2026-01-30T10:30:00Z",
 *   lastLogin: "2026-01-30T15:45:00Z",
 *   orders: [{id, productType, quantity, price, createdAt}, ...],
 *   preferences: {
 *     city: "Москва",
 *     notifications: true,
 *     newsletter: false
 *   }
 * }
 */

/**
 * Order Schema:
 * {
 *   id: "order_1234567890",
 *   userId: "user_1234567890",
 *   productType: "standard|premium|bulk",
 *   quantity: 100,
 *   price: 5000,
 *   status: "pending|processing|shipped|delivered|cancelled",
 *   city: "Москва",
 *   createdAt: "2026-01-30T10:30:00Z",
 *   updatedAt: "2026-01-30T15:45:00Z"
 * }
 */

// ==================== DATABASE UTILITIES ====================

/**
 * Initialize database with default data
 */
function initializeDatabase() {
    try {
        // Check if database is already initialized
        if (localStorage.getItem('db_version')) {
            console.log('Database already initialized');
            return;
        }
        
        // Initialize empty collections
        localStorage.setItem('users_db', JSON.stringify([]));
        localStorage.setItem('orders_db', JSON.stringify([]));
        localStorage.setItem('preferences_db', JSON.stringify({
            siteName: 'Новоз М',
            supportEmail: 'support@novoz-m.ru',
            version: '1.0.0'
        }));
        
        localStorage.setItem('db_version', '1.0.0');
        console.log('Database initialized successfully');
        
        return true;
    } catch (error) {
        console.error('Database initialization error:', error);
        return false;
    }
}

/**
 * Add sample data for testing
 */
function addSampleData() {
    try {
        const sampleUsers = [
            {
                id: 'user_sample1',
                email: 'test@gmail.com',
                password: '2u3p9k', // hash of "password123"
                createdAt: new Date(Date.now() - 86400000 * 7).toISOString(), // 7 days ago
                lastLogin: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
                orders: [
                    {
                        id: 'order_001',
                        productType: 'standard',
                        quantity: 50,
                        price: 2500,
                        createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
                    }
                ],
                preferences: {
                    city: 'Москва',
                    notifications: true,
                    newsletter: false
                }
            }
        ];
        
        const sampleOrders = [
            {
                id: 'order_001',
                userId: 'user_sample1',
                productType: 'standard',
                quantity: 50,
                price: 2500,
                status: 'delivered',
                city: 'Москва',
                createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
                updatedAt: new Date(Date.now() - 86400000 * 2).toISOString()
            }
        ];
        
        localStorage.setItem('users_db', JSON.stringify(sampleUsers));
        localStorage.setItem('orders_db', JSON.stringify(sampleOrders));
        
        console.log('Sample data added successfully');
        return true;
    } catch (error) {
        console.error('Error adding sample data:', error);
        return false;
    }
}

/**
 * Get database statistics
 */
function getDatabaseStats() {
    try {
        const users = JSON.parse(localStorage.getItem('users_db') || '[]');
        const orders = JSON.parse(localStorage.getItem('orders_db') || '[]');
        
        return {
            totalUsers: users.length,
            totalOrders: orders.length,
            totalRevenue: orders.reduce((sum, order) => sum + (order.price || 0), 0),
            lastUpdated: new Date().toISOString()
        };
    } catch (error) {
        console.error('Error getting database stats:', error);
        return null;
    }
}

/**
 * Export all database data
 */
function exportDatabase() {
    try {
        const data = {
            exportDate: new Date().toISOString(),
            users: JSON.parse(localStorage.getItem('users_db') || '[]'),
            orders: JSON.parse(localStorage.getItem('orders_db') || '[]'),
            preferences: JSON.parse(localStorage.getItem('preferences_db') || '{}')
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `novoz-m-database-${Date.now()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        return true;
    } catch (error) {
        console.error('Error exporting database:', error);
        return false;
    }
}

/**
 * Clear all database data (WARNING: IRREVERSIBLE)
 */
function clearDatabase() {
    const confirmation = confirm(
        'Вы уверены, что хотите очистить ВСЮ базу данных?\n\n' +
        'Это действие необратимо и удалит всех пользователей и заказы!'
    );
    
    if (!confirmation) return false;
    
    const finalConfirmation = prompt('Введите "ОЧИСТИТЬ" для подтверждения:');
    if (finalConfirmation === 'ОЧИСТИТЬ') {
        try {
            localStorage.setItem('users_db', JSON.stringify([]));
            localStorage.setItem('orders_db', JSON.stringify([]));
            console.log('Database cleared successfully');
            return true;
        } catch (error) {
            console.error('Error clearing database:', error);
            return false;
        }
    }
    
    return false;
}

/**
 * Get database info
 */
function getDatabaseInfo() {
    try {
        const stats = getDatabaseStats();
        const info = {
            ...stats,
            dbVersion: localStorage.getItem('db_version'),
            storageUsed: new Blob(Object.values(localStorage)).size,
            storageUsedMB: (new Blob(Object.values(localStorage)).size / 1024 / 1024).toFixed(2)
        };
        
        return info;
    } catch (error) {
        console.error('Error getting database info:', error);
        return null;
    }
}

// ==================== AUTOMATIC INITIALIZATION ====================

// Initialize database when script loads
document.addEventListener('DOMContentLoaded', () => {
    initializeDatabase();
});

// Also initialize on script load (for early execution)
initializeDatabase();

// Export functions to window for console access
window.dbUtils = {
    initialize: initializeDatabase,
    addSample: addSampleData,
    getStats: getDatabaseStats,
    getInfo: getDatabaseInfo,
    export: exportDatabase,
    clear: clearDatabase
};

console.log('Database utilities loaded. Use window.dbUtils to access functions.');
