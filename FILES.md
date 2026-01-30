# 📋 Описание файлов проекта

## Структура каталога

```
novoz-m/
├── 📄 index.html              # Главная страница (427 строк)
├── 📁 css/
│   └── 📄 style.css           # Основные стили (1300+ строк)
├── 📁 js/
│   ├── 📄 auth.js             # Система авторизации (~170 строк)
│   ├── 📄 main.js             # Основная логика (~370 строк)
│   └── 📄 theme.js            # Управление темами (~50 строк)
├── 📁 server/
│   ├── 📄 server.js           # Node.js Express сервер (~130 строк)
│   └── 📄 package.json        # Зависимости Node.js
├── 📄 logo.png                # Логотип/иконка
├── 📄 README.md               # Основная документация
├── 📄 IMPROVEMENTS.md         # Все проведённые улучшения
├── 📄 TESTING.md              # Инструкции по тестированию
└── 📄 FILES.md                # Этот файл
```

## 📄 Файлы проекта

### index.html (427 строк)
**Назначение:** Главная HTML страница сайта

**Основные секции:**
1. **Splash Screen** - Начальный экран с логотипом
2. **City Modal** - Модалка выбора города
3. **Cookie Consent** - Запрос на согласие cookies
4. **Header** - Шапка с навигацией и кнопками
5. **Hero Section** - Главная секция с описанием
6. **Products Section** - Карточки товаров (3 товара)
7. **Delivery Section** - Информация о доставке и калькулятор
8. **About Section** - Информация о компании
9. **Contacts Section** - Контактная информация
10. **Footer** - Подвал с ссылками и соцсетями
11. **Auth Modal** - Модалка авторизации/регистрации
12. **Settings Modal** - Модалка настроек

**Подключаемые файлы:**
- css/style.css
- js/theme.js
- js/auth.js
- js/main.js

---

### css/style.css (1300+ строк)
**Назначение:** Все стили и адаптация сайта

**Основные разделы:**

#### 1. **VARIABLES** (строки 1-40)
- Определение CSS переменных (цвета, радиусы, тени и т.д.)
- Светлая и тёмная тема

#### 2. **RESET & BASE** (строки 42-110)
- Reset стилей
- HTML глобальные стили
- Body базовые стили
- Скрытие scrollbar

#### 3. **SPLASH SCREEN** (строки 112-155)
- Экран загрузки с анимацией
- Логотип с вращением

#### 4. **MODAL OVERLAY** (строки 157-230)
- Стили модальных окон
- Backdrop blur эффект
- Кнопка закрытия

#### 5. **CITY MODAL** (строки 232-250)
- Модалка выбора города

#### 6. **COOKIE BANNER** (строки 252-310)
- Баннер с уведомлением о cookies
- Движение снизу вверх

#### 7. **BUTTONS** (строки 312-470)
- Все варианты кнопок (primary, secondary, outline, gradient, hero, danger)
- Hover эффекты
- Icon button
- Кнопка заказа

#### 8. **HEADER** (строки 472-530)
- Sticky header
- Logo и навигация
- Header actions (settings, login)
- Navbar links с underline animation

#### 9. **CONTAINER** (строки 532-540)
- Max-width контейнер

#### 10. **HERO SECTION** (строки 542-630)
- Hero background с градиентом
- Title с gradient text
- Subtitle и description
- Stats cards
- Floating card animation
- Hero button

#### 11. **SECTIONS** (строки 632-680)
- Section базовые стили
- Section titles с underline

#### 12. **PRODUCTS** (строки 682-770)
- Products grid
- Product cards с hover эффектом
- Featured product badge
- Product icon, title, price, features

#### 13. **DELIVERY** (строки 772-900)
- Delivery info cards
- Delivery calculator
- Form groups
- Calculation result display

#### 14. **ABOUT** (строки 902-1000)
- About content grid
- Features list
- Image placeholder с emoji

#### 15. **CONTACTS** (строки 1002-1060)
- Contacts grid
- Contact cards

#### 16. **FOOTER** (строки 1062-1140)
- Footer layout
- Social links
- Footer credit

#### 17. **AUTH MODAL** (строки 1142-1230)
- Auth tabs (login/register)
- Forms styling
- Form footer links

#### 18. **SETTINGS MODAL** (строки 1232-1310)
- Settings sections
- Theme selector
- Danger zone

#### 19. **RESPONSIVE** (строки 1312-1800+)
- **1024px** - Планшеты
- **768px** - Мобильные
- **480px** - Маленькие телефоны
- Все адаптивные стили

#### 20. **SCROLLBAR** (строки 1820-1830)
- Полное скрытие scrollbar

#### 21. **ANIMATIONS** (строки 1832-1900)
- Keyframe анимации:
  - slideInUp
  - slideInRight
  - slideOutRight
  - splashFadeIn
  - logoSpin
  - float (для плавающих элементов)
  - fadeIn
  - gradientShift

#### 22. **TOUCH OPTIMIZATIONS** (последние строки)
- Отключение hover на touch devices
- Touch-friendly размеры кнопок

---

### js/auth.js (~170 строк)
**Назначение:** Система авторизации и управления пользователями

**Функции:**

#### `isValidEmail(email)`
- Валидация email формата
- Проверка на разрешённые домены
- Возвращает объект с статусом и сообщением об ошибке

#### `switchAuthTab(tab)`
- Переключение между вкладками "Вход" и "Регистрация"
- Управление классами active

#### `getAllUsers()`
- Получение всех пользователей из localStorage
- Возвращает массив пользователей

#### `saveUsers(users)`
- Сохранение пользователей в localStorage

#### `hashPassword(password)`
- Простое хеширование пароля (client-side)
- Используется простой хеш для демонстрации

#### Event Listeners
- **loginForm submit** - Вход в аккаунт с валидацией
- **registerForm submit** - Регистрация новго пользователя

#### `logout()`
- Выход из аккаунта
- Очистка localStorage
- Обновление UI

**Разрешённые домены email:**
- gmail.com
- outlook.com
- mail.ru
- yandex.ru
- ya.ru
- rambler.ru
- mail.com
- yahoo.com

---

### js/main.js (~370 строк)
**Назначение:** Основная логика сайта

**Глобальные переменные:**
- `currentUser` - Текущий авторизованный пользователь
- `currentCity` - Выбранный город

**Функции инициализации:**

#### `initializeSite()`
- Показ splash screen
- Проверка cookies
- Загрузка сессии пользователя
- Инициализация всех функций

#### `preventDoubleTapZoom()`
- Предотвращение двойного tap zoom на мобильных

**Splash Screen:**

#### `closeSplash()`
- Закрытие splash screen
- Показ city modal

**Город:**

#### `detectCity()`
- Mock функция для детекции города
- Случайный выбор из списка городов

#### `confirmCity()`
- Подтверждение выбора города

#### `changeCity()`
- Смена города через prompt

**Cookies:**

#### `acceptCookies()`
- Принятие cookies

#### `declineCookies()`
- Отказ от cookies

#### `manageCookies()`
- Показ информации управления cookies

**Модалки:**

#### `closeModal(modalId)`
- Закрытие модалки по ID

#### `openAuthModal()` / `closeAuthModal()`
- Управление модалкой авторизации

#### `openSettings()` / `closeSettings()`
- Управление модалкой настроек

**Навигация:**

#### `scrollToSection(sectionId)`
- Плавный скролл к секции

#### `initSmoothScroll()`
- Инициализация smooth scroll для всех ссылок

**Animations:**

#### `initScrollAnimations()`
- Инициализация IntersectionObserver
- Добавление animation класса при скролле

**Калькулятор доставки:**

#### `calculateDelivery()`
- Расчет стоимости товара и доставки
- Формула: товар + доставка = итого
- Валидация отрицательных значений

**Заказы:**

#### `orderProduct(productType)`
- Оформление заказа товара
- Проверка авторизации

#### `orderWithCalc()`
- Оформление заказа через калькулятор
- Валидация города и количества

**Управление пользователем:**

#### `updateUserUI()`
- Обновление кнопки входа в шапке
- Отображение email пользователя

#### `exportData()`
- Экспорт данных пользователя в JSON
- Скачивание файла

#### `deleteAccount()`
- Удаление аккаунта с подтверждением
- Очистка localStorage

**Уведомления:**

#### `showNotification(message, type)`
- Система уведомлений
- Типы: 'info', 'success', 'error'
- Автоматическое скрытие через 3 секунды

---

### js/theme.js (~50 строк)
**Назначение:** Управление темой (светлая/тёмная)

**Функции:**

#### `initTheme()`
- Инициализация темы при загрузке
- Загрузка сохранённой темы из localStorage

#### `setTheme(theme)`
- Установка новой темы
- Сохранение в localStorage
- Обновление UI кнопок

#### `updateThemeButtons(theme)`
- Обновление активной кнопки темы

#### `applyTheme(theme)`
- Применение CSS переменных темы
- Поддержка режима 'auto' (система)
- Использует `html[data-theme]` атрибут

**Event Listeners:**
- Слушание изменения системной темы
- Автоматическое переключение при режиме 'auto'

---

### server/server.js (~130 строк)
**Назначение:** Node.js Express сервер (опциональный)

**API endpoints:**

#### `POST /api/register`
- Регистрация нового пользователя
- Валидация email и пароля
- Возвращает JSON ответ

#### `POST /api/login`
- Вход в аккаунт
- Возвращает user данные без пароля

#### `DELETE /api/delete-account`
- Удаление аккаунта
- Удаление записи из файла

**Middleware:**
- `express.json()` - Парсинг JSON
- `express.static()` - Статические файлы

**Хранение данных:**
- `users.txt` - Текстовый файл с JSON записями пользователей

**Функции:**

#### `initUsersFile()`
- Создание файла users.txt если его нет

#### `readUsers()`
- Чтение пользователей из файла

#### `writeUsers(users)`
- Запись пользователей в файл

#### `hashPassword(password)`
- SHA256 хеширование пароля

---

### server/package.json
**Назначение:** Конфигурация Node.js проекта

**Зависимости:**
- express: ^4.18.2

**Dev зависимости:**
- nodemon: ^3.0.1

**Scripts:**
- `npm start` - Запуск сервера
- `npm run dev` - Запуск с автоперезагрузкой (nodemon)

---

### logo.png
**Назначение:** Логотип/иконка сайта

---

### README.md
**Назначение:** Основная документация проекта

**Содержит:**
- Описание проекта
- Особенности
- Инструкции по запуску
- Структура проекта
- Цветовая схема
- Адаптивность
- Технологии
- Функции

---

### IMPROVEMENTS.md
**Назначение:** Описание всех проведённых улучшений

**Содержит:**
- Скрытие scrollbar
- Мобильная адаптация
- Исправление ошибок
- Оптимизация CSS
- Улучшения JavaScript
- HTML и Meta-теги
- Touch оптимизация
- Размеры шрифтов

---

### TESTING.md
**Назначение:** Инструкции по тестированию

**Включает:**
- Чек-листы для всех функций
- Проверку на разных устройствах
- Тестирование авторизации
- Проверку производительности
- Решения распространенных проблем

---

### FILES.md
**Назначение:** Этот файл - описание структуры проекта

---

## 📊 Статистика

| Метрика | Значение |
|---------|----------|
| HTML строк | 427 |
| CSS строк | 1300+ |
| JS строк | 590+ |
| Функций | 50+ |
| Адаптивные breakpoints | 4 |
| Цветовые темы | 2 (+ auto) |
| API endpoints | 3 |
| Модальные окна | 4 |
| Секции на странице | 7 |
| Touch-friendly элементы | 100% |

## 🔗 Зависимости между файлами

```
index.html
├── css/style.css (все стили)
├── js/theme.js (инициализация темы)
├── js/auth.js (авторизация)
└── js/main.js (основная логика)
    ├── использует theme.js
    ├── использует auth.js
    └── использует localStorage

server/server.js
├── package.json (зависимости)
├── users.txt (база данных)
└── всё выше по цепи
```

## ✅ Все файлы проекта

- ✅ index.html - Главная страница
- ✅ css/style.css - Все стили и адаптация
- ✅ js/auth.js - Авторизация и управление пользователями
- ✅ js/main.js - Основная логика сайта
- ✅ js/theme.js - Управление темами
- ✅ server/server.js - Node.js сервер
- ✅ server/package.json - Зависимости
- ✅ logo.png - Логотип
- ✅ README.md - Основная документация
- ✅ IMPROVEMENTS.md - Улучшения
- ✅ TESTING.md - Тестирование
- ✅ FILES.md - Описание файлов (этот файл)

---

**Все файлы готовы к использованию! 🚀**
