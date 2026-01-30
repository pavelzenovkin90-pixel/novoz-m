const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

// Users file path
const USERS_FILE = path.join(__dirname, 'users.txt');

// Initialize users file
async function initUsersFile() {
    try {
        await fs.access(USERS_FILE);
    } catch {
        await fs.writeFile(USERS_FILE, '');
    }
}

// Read users
async function readUsers() {
    try {
        const data = await fs.readFile(USERS_FILE, 'utf8');
        if (!data.trim()) return [];
        return data.split('\n').filter(line => line.trim()).map(line => JSON.parse(line));
    } catch {
        return [];
    }
}

// Write users
async function writeUsers(users) {
    const content = users.map(u => JSON.stringify(u)).join('\n');
    await fs.writeFile(USERS_FILE, content);
}

// Hash password
function hashPassword(password) {
    return crypto.createHash('sha256').update(password).digest('hex');
}

// ==================== API ROUTES ====================

// Register
app.post('/api/register', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Validation
        if (!email || !password) {
            return res.status(400).json({ message: 'Заполните email и пароль' });
        }
        
        const users = await readUsers();
        
        // Check if user exists
        if (users.find(u => u.email === email)) {
            return res.status(400).json({ message: 'Пользователь с таким email уже существует' });
        }
        
        // Create new user
        const newUser = {
            id: Date.now().toString(),
            email,
            password: hashPassword(password),
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        await writeUsers(users);
        
        res.json({ message: 'Регистрация успешна' });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// Login
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const users = await readUsers();
        const user = users.find(u => u.email === email && u.password === hashPassword(password));
        
        if (!user) {
            return res.status(401).json({ message: 'Неверный email или пароль' });
        }
        
        // Return user data without password
        res.json({ 
            user: {
                id: user.id,
                email: user.email
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// Delete account
app.delete('/api/delete-account', async (req, res) => {
    try {
        const { email } = req.body;
        
        let users = await readUsers();
        users = users.filter(u => u.email !== email);
        await writeUsers(users);
        
        res.json({ message: 'Аккаунт удален' });
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// Start server
initUsersFile().then(() => {
    app.listen(PORT, () => {
        console.log(`🚜 Сервер "Новоз М" запущен на http://localhost:${PORT}`);
    });
});