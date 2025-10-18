# 🚀 Руководство по экспорту проекта

Это руководство поможет вам экспортировать и запустить проект локально.

## 📋 Шаг 1: Создание локального проекта

```bash
# Создайте новую папку для проекта
mkdir telegram-chat
cd telegram-chat

# Инициализируйте npm проект
npm init -y
```

## 📝 Шаг 2: Скопируйте конфигурационные файлы

Скопируйте следующие файлы из корня проекта:
- `package.json`
- `vite.config.ts`
- `tsconfig.json`
- `tsconfig.node.json`
- `index.html`
- `.gitignore`

## 📂 Шаг 3: Создайте структуру папок

```bash
mkdir -p src/components/ui
mkdir -p src/components/figma
mkdir -p src/types
mkdir -p src/utils
mkdir -p src/styles
mkdir -p public
```

## 📋 Шаг 4: Скопируйте файлы проекта

### Основные файлы (в папку `src/`):
- `/App.tsx` → `src/App.tsx`
- `/main.tsx` → `src/main.tsx`

### Стили (в папку `src/styles/`):
- `/styles/globals.css` → `src/styles/globals.css`

### Компоненты (в папку `src/components/`):
Скопируйте все файлы из `/components/`:
- `AddToContactsCard.tsx`
- `ChatMessage.tsx`
- `ChatScreen.tsx`
- `Composer.tsx`
- `ContactList.tsx`
- `ContactRow.tsx`
- `GuestNamePrompt.tsx`
- `LoginPage.tsx`
- `Logo.tsx`
- `MediaGallery.tsx`
- `MessageBubble.tsx`
- `NotesField.tsx`
- `PWACard.tsx`
- `PersonalInfo.tsx`
- `PremiumModal.tsx`
- `TypingIndicator.tsx`

### UI компоненты (в папку `src/components/ui/`):
Скопируйте все файлы из `/components/ui/`

### Figma компоненты (в папку `src/components/figma/`):
Скопируйте все файлы из `/components/figma/`

### Типы (в папку `src/types/`):
- `/types/index.ts` → `src/types/index.ts`

### Утилиты (в папку `src/utils/`):
- `/utils/autoReply.ts` → `src/utils/autoReply.ts`
- `/utils/mockData.ts` → `src/utils/mockData.ts`

## 🖼️ Шаг 5: Экспорт логотипа

1. Откройте файл `/components/Logo.tsx`
2. Найдите строку: `import logoImage from 'figma:asset/...'`
3. Сделайте скриншот или экспорт логотипа из приложения
4. Сохраните изображение как `public/logo.png`
5. В файле `src/components/Logo.tsx` замените импорт на:
   ```typescript
   const logoImage = '/logo.png';
   ```

## 📦 Шаг 6: Установка зависимостей

```bash
npm install
```

## 🚀 Шаг 7: Запуск проекта

```bash
npm run dev
```

Приложение будет доступно на: `http://localhost:5173`

## 🔧 Шаг 8: Сборка для продакшена

```bash
npm run build
```

Готовые файлы будут в папке `dist/`

## 📱 Данные для тестирования

### Вход как владелец аккаунта:
- **Телефон:** `9998889991111`
- После входа вы увидите список контактов

### Гостевой доступ:
- Откройте: `http://localhost:5173/dosiya888`
- Начните чат без регистрации

## ⚙️ Структура финального проекта

```
telegram-chat/
├── public/
│   └── logo.png                    (ваш логотип)
├── src/
│   ├── components/
│   │   ├── ui/                     (все UI компоненты)
│   │   ├── figma/                  (Figma компоненты)
│   │   └── *.tsx                   (все основные компоненты)
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── autoReply.ts
│   │   └── mockData.ts
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tsconfig.node.json
```

## 🎯 Важные замечания

1. **Импорты:** Все импорты в скопированных файлах должны начинаться с `./` или `../`
2. **Логотип:** Обязательно замените Figma asset путь на обычный импорт
3. **Стили:** Убедитесь, что `globals.css` импортируется в `main.tsx`
4. **TypeScript:** Если возникают ошибки типов, проверьте `tsconfig.json`

## 🐛 Решение проблем

### Ошибка: "Cannot find module"
- Проверьте, что все файлы скопированы в правильные папки
- Убедитесь, что пути импортов правильные

### Стили не применяются
- Проверьте, что `globals.css` импортируется в `main.tsx`
- Убедитесь, что Tailwind CSS настроен правильно

### Логотип не отображается
- Убедитесь, что файл `logo.png` находится в папке `public/`
- Проверьте, что импорт изменен на `const logoImage = '/logo.png';`
