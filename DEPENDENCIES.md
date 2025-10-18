# 📦 Зависимости проекта

## Production зависимости

### React Core
- **react** `^18.3.1` - React библиотека
- **react-dom** `^18.3.1` - React DOM рендеринг

### UI Components (Radix UI)
- **@radix-ui/react-avatar** `^1.1.1` - Компонент аватара
- **@radix-ui/react-dialog** `^1.1.2` - Модальные окна
- **@radix-ui/react-dropdown-menu** `^2.1.2` - Выпадающие меню
- **@radix-ui/react-scroll-area** `^1.2.0` - Кастомная прокрутка
- **@radix-ui/react-slot** `^1.1.0` - Композиция компонентов
- **@radix-ui/react-label** `^2.1.0` - Лейблы для форм
- **@radix-ui/react-separator** `^1.1.0` - Разделители
- **@radix-ui/react-select** `^2.1.2` - Селекты
- **@radix-ui/react-switch** `^1.1.1` - Переключатели
- **@radix-ui/react-tabs** `^1.1.1` - Табы
- **@radix-ui/react-tooltip** `^1.1.4` - Подсказки
- **@radix-ui/react-accordion** `^1.2.1` - Аккордеоны
- **@radix-ui/react-alert-dialog** `^1.1.2` - Диалоги предупреждений
- **@radix-ui/react-aspect-ratio** `^1.1.0` - Соотношение сторон
- **@radix-ui/react-checkbox** `^1.1.2` - Чекбоксы
- **@radix-ui/react-collapsible** `^1.1.1` - Сворачиваемые блоки
- **@radix-ui/react-context-menu** `^2.2.2` - Контекстное меню
- **@radix-ui/react-menubar** `^1.1.2` - Меню бар
- **@radix-ui/react-navigation-menu** `^1.2.1` - Навигационное меню
- **@radix-ui/react-popover** `^1.1.2` - Поповеры
- **@radix-ui/react-progress** `^1.1.0` - Прогресс бары
- **@radix-ui/react-radio-group** `^1.2.1` - Радио кнопки
- **@radix-ui/react-slider** `^1.2.1` - Слайдеры
- **@radix-ui/react-toggle** `^1.1.0` - Переключатели
- **@radix-ui/react-toggle-group** `^1.1.0` - Группы переключателей

### Утилиты
- **lucide-react** `^0.454.0` - Иконки
- **clsx** `^2.1.1` - Утилита для классов
- **tailwind-merge** `^2.5.4` - Объединение Tailwind классов
- **class-variance-authority** `^0.7.1` - Варианты компонентов

### Уведомления и Формы
- **sonner** `2.0.3` - Toast уведомления
- **react-hook-form** `7.55.0` - Управление формами

## Development зависимости

### Build Tools
- **vite** `^5.4.10` - Сборщик и dev сервер
- **@vitejs/plugin-react** `^4.3.3` - React плагин для Vite

### TypeScript
- **typescript** `~5.6.2` - TypeScript компилятор
- **@types/react** `^18.3.12` - TypeScript типы для React
- **@types/react-dom** `^18.3.1` - TypeScript типы для React DOM

### Linting
- **eslint** `^9.13.0` - ESLint
- **@eslint/js** `^9.13.0` - ESLint конфиг
- **eslint-plugin-react-hooks** `^5.0.0` - ESLint правила для хуков
- **eslint-plugin-react-refresh** `^0.4.14` - ESLint для React Refresh
- **typescript-eslint** `^8.11.0` - ESLint для TypeScript
- **globals** `^15.11.0` - Глобальные переменные для ESLint

### Styling
- **tailwindcss** `^4.0.0-alpha.25` - Tailwind CSS v4
- **@tailwindcss/vite** `^4.0.0-alpha.25` - Tailwind Vite плагин

---

## 🔧 Установка всех зависимостей

```bash
npm install
```

---

## 📊 Размер пакетов

Приблизительный размер production build:

- **React + React DOM**: ~140 KB (gzip)
- **Radix UI компоненты**: ~80 KB (gzip)
- **Утилиты**: ~20 KB (gzip)
- **Приложение**: ~100 KB (gzip)

**Итого**: ~340 KB (gzip) для первой загрузки

---

## 🔄 Обновление зависимостей

```bash
# Проверить устаревшие пакеты
npm outdated

# Обновить все зависимости
npm update

# Обновить до последних версий (осторожно!)
npx npm-check-updates -u
npm install
```

---

## ⚠️ Важные замечания

### Фиксированные версии

Некоторые пакеты имеют фиксированные версии (без `^`):

- **sonner**: `2.0.3` - для совместимости с toast
- **react-hook-form**: `7.55.0` - для стабильности API

### Tailwind CSS v4

Проект использует **Tailwind CSS v4 (alpha)**. Это экспериментальная версия с новым синтаксисом:

- CSS-first конфигурация
- Нативные CSS переменные
- Улучшенная производительность
- Нет `tailwind.config.js`

Если нужна стабильность, можно откатиться на Tailwind v3:

```bash
npm install -D tailwindcss@latest @tailwindcss/vite
```

---

## 🚫 НЕ используются

Следующие пакеты **не требуются** для этого проекта:

- ❌ react-router-dom (используется встроенная навигация)
- ❌ axios (используется fetch API)
- ❌ zustand/redux (используется React state)
- ❌ react-query (используются mock данные)

---

## 🔍 Проверка установки

```bash
# Проверить все установленные пакеты
npm list --depth=0

# Проверить отсутствие уязвимостей
npm audit

# Исправить уязвимости (если есть)
npm audit fix
```

---

## 📦 CDN версии (опционально)

Для быстрого прототипирования можно использовать CDN:

```html
<!-- React -->
<script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>

<!-- Не рекомендуется для production! -->
```

---

## 🎯 Минимальные требования

- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0

```bash
# Проверить версии
node --version
npm --version
```
