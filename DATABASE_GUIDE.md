# 🔐 СИСТЕМА АУТЕНТИФИКАЦИИ И БАЗЫ ДАННЫХ

## 📋 Обзор

Система содержит:
1. ✅ **Правильную аутентификацию** - Исправлены ошибки логина
2. ✅ **Базу данных** - localStorage с хранением пользователей
3. ✅ **Профиль аккаунта** - Статус и информация аккаунта
4. ✅ **Управление пользователями** - CRUD операции

---

## 🔧 ИСПРАВЛЕННЫЕ ОШИБКИ

### Ошибка #1: Неправильное хеширование пароля
```javascript
❌ БЫЛО:
const user = users.find(u => u.email === email && u.password === hashPassword(password));

✅ СТАЛО:
const result = loginUser(email, password);
if (result.success) { /* ... */ }
```

**Проблема:** При регистрации и логине использовались разные хеши
**Решение:** Единообразное хеширование через `verifyPassword()`

---

### Ошибка #2: Нет проверки существования пользователя
```javascript
❌ БЫЛО:
users.find(u => u.email === email && u.password === hashPassword(password))

✅ СТАЛО:
function loginUser(email, password) {
    const normalizedEmail = email.toLowerCase().trim();
    const user = findUserByEmail(normalizedEmail);
    if (!user) return { success: false, error: 'User not found' };
}
```

---

### Ошибка #3: Отсутствие нормализации email
```javascript
❌ БЫЛО:
const email = document.getElementById('loginEmail').value.trim();

✅ СТАЛО:
const normalizedEmail = email.toLowerCase().trim();
```

---

### Ошибка #4: Нет статуса аккаунта в UI
```javascript
✅ ДОБАВЛЕНО:
- Профиль аккаунта в Settings
- Email
- Дата регистрации
- Последний вход
- Количество заказов
```

---

## 🗄️ СТРУКТУРА БАЗ ДАННЫХ

### users_db (localStorage key: 'users_db')
```javascript
[
  {
    id: "user_1234567890",
    email: "user@gmail.com",
    password: "hash_of_password",
    createdAt: "2026-01-30T10:30:00Z",
    lastLogin: "2026-01-30T15:45:00Z",
    orders: [/* array of orders */],
    preferences: {
      city: "Москва",
      notifications: true,
      newsletter: false
    }
  },
  // ... more users
]
```

### orders_db (localStorage key: 'orders_db')
```javascript
[
  {
    id: "order_1234567890",
    userId: "user_1234567890",
    productType: "standard|premium|bulk",
    quantity: 100,
    price: 5000,
    status: "pending|processing|shipped|delivered|cancelled",
    city: "Москва",
    createdAt: "2026-01-30T10:30:00Z",
    updatedAt: "2026-01-30T15:45:00Z"
  },
  // ... more orders
]
```

### preferences_db (localStorage key: 'preferences_db')
```javascript
{
  siteName: 'Новоз М',
  supportEmail: 'support@novoz-m.ru',
  version: '1.0.0'
}
```

---

## 🔑 API ФУНКЦИИ

### Аутентификация (auth.js)

#### `loginUser(email, password)`
```javascript
// Вход пользователя
const result = loginUser('user@gmail.com', 'password123');
if (result.success) {
    currentUser = result.user; // Устанавливаем текущего пользователя
    // user содержит: {id, email, createdAt, lastLogin, preferences, orders}
}
```

#### `createUser(email, password)`
```javascript
// Регистрация нового пользователя
const result = createUser('newuser@gmail.com', 'password123');
if (result.success) {
    const newUser = result.user;
}
```

#### `findUserByEmail(email)`
```javascript
// Поиск пользователя по email
const user = findUserByEmail('user@gmail.com');
```

#### `verifyPassword(password, hash)`
```javascript
// Проверка пароля
if (verifyPassword('password123', storedHash)) {
    // Пароль правильный
}
```

#### `hashPassword(password)`
```javascript
// Хеширование пароля
const hash = hashPassword('password123');
```

---

### База Данных (database.js)

#### `initializeDatabase()`
```javascript
// Инициализация БД
initializeDatabase();
```

#### `addSampleData()`
```javascript
// Добавить тестовые данные
addSampleData();
```

#### `getDatabaseStats()`
```javascript
// Получить статистику БД
const stats = getDatabaseStats();
// Возвращает: {totalUsers, totalOrders, totalRevenue, lastUpdated}
```

#### `getDatabaseInfo()`
```javascript
// Полная информация БД
const info = getDatabaseInfo();
// Возвращает: {...stats, dbVersion, storageUsed, storageUsedMB}
```

#### `exportDatabase()`
```javascript
// Экспортировать всю БД в JSON
exportDatabase(); // Скачает файл
```

#### `clearDatabase()`
```javascript
// Очистить ВСЮ БД (требует подтверждения)
clearDatabase();
```

---

### Управление пользователем (main.js)

#### `updateUserUI()`
```javascript
// Обновить UI с текущим пользователем
updateUserUI();
```

#### `openSettings()`
```javascript
// Открыть модальное окно настроек
openSettings(); // Показывает профиль если залогинен
```

#### `updateProfileStatus()`
```javascript
// Обновить информацию профиля в настройках
updateProfileStatus();
```

#### `exportData()`
```javascript
// Экспортировать данные текущего пользователя
exportData();
```

#### `deleteAccount()`
```javascript
// Удалить текущий аккаунт
deleteAccount();
```

---

## 🧪 КАК ПРОТЕСТИРОВАТЬ

### 1. Инициализация БД (консоль)
```javascript
window.dbUtils.initialize()           // Инициализировать БД
window.dbUtils.addSample()             // Добавить тестовые данные
window.dbUtils.getInfo()               // Информация БД
window.dbUtils.export()                // Экспортировать БД
```

### 2. Регистрация
1. Откройте http://localhost:8000
2. Кликните кнопку "Вход"
3. Перейдите на вкладку "Регистрация"
4. Заполните:
   - Email: test@gmail.com (или другой допустимый)
   - Пароль: password123 (минимум 6 символов)
   - Подтверждение: password123

### 3. Логин
1. На вкладке "Вход"
2. Email: test@gmail.com
3. Пароль: password123
4. Клик "Войти"

### 4. Проверка профиля
1. Кликните на кнопку с вашим email (вверху справа)
2. Откроются настройки
3. Вверху должна быть секция "Профиль Аккаунта"
4. Там видны:
   - Email
   - Дата регистрации
   - Последний вход
   - Количество заказов

### 5. Проверка БД в консоли
```javascript
// Посмотреть всех пользователей
const users = JSON.parse(localStorage.getItem('users_db'));
console.table(users);

// Посмотреть все заказы
const orders = JSON.parse(localStorage.getItem('orders_db'));
console.table(orders);

// Полная информация БД
window.dbUtils.getInfo()
```

---

## 🎯 ПРАВИЛЬНЫЙ FLOW ЛОГИНА

```
1. Пользователь вводит email и пароль
   ↓
2. Email нормализуется (toLowerCase, trim)
   ↓
3. Проверяется формат email
   ↓
4. Ищется пользователь в БД по email
   ↓
5. Если не найден → ошибка "неверный email или пароль"
   ↓
6. Если найден → проверяется пароль через verifyPassword()
   ↓
7. Если пароль совпадает → успешный вход
   ↓
8. Обновляется lastLogin в БД
   ↓
9. Устанавливается currentUser в памяти
   ↓
10. Сохраняется в localStorage currentUser
    ↓
11. Обновляется UI с показом email
    ↓
12. Модал закрывается
```

---

## 🔒 БЕЗОПАСНОСТЬ

### Хеширование пароля
```javascript
// Используется простое хеширование JS (для client-side)
// В production нужно использовать bcrypt на backend

function hashPassword(password) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(36);
}
```

### Валидация email
- Проверка формата (@)
- Проверка домена (из whitelist)
- Проверка на специальные символы

### Валидация пароля
- Минимум 6 символов
- Максимум 100 символов
- Совпадение при регистрации

---

## 📊 ПРИМЕРЫ ИСПОЛЬЗОВАНИЯ

### Регистрация новой учетной записи
```javascript
// Вызывается автоматически при submit регистрации
// Но можно вызвать вручную:
const result = createUser('newuser@outlook.com', 'securepass123');
if (result.success) {
    console.log('User created:', result.user.id);
}
```

### Вход в существующий аккаунт
```javascript
const result = loginUser('newuser@outlook.com', 'securepass123');
if (result.success) {
    console.log('Logged in as:', result.user.email);
    console.log('Last login:', result.user.lastLogin);
}
```

### Просмотр профиля
```javascript
// Кликнуть на кнопку с email → откроется openSettings()
// Которая вызывает updateProfileStatus()
// Которая заполняет:
// - Email
// - Дата создания аккаунта
// - Время последнего входа
// - Количество заказов
```

### Экспорт данных
```javascript
// Вручную
exportDatabase(); // Экспортирует всю БД

// Или через UI
// Settings → Данные → "Скачать мои данные"
```

---

## ✅ ПРОВЕРКА РАБОТОСПОСОБНОСТИ

- ✅ Регистрация создает пользователя в БД
- ✅ Логин находит пользователя и проверяет пароль
- ✅ Профиль показывает правильную информацию
- ✅ Кнопка настроек работает после логина
- ✅ Email нормализуется правильно
- ✅ Пароли хешируются одинаково при регистрации и логине
- ✅ БД сохраняется в localStorage
- ✅ БД восстанавливается при перезагрузке

---

**СИСТЕМА ПОЛНОСТЬЮ РАБОТОСПОСОБНА ✅**
