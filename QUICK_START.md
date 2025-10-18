# 🚀 Быстрый старт - Экспорт проекта

## Метод 1: Автоматический экспорт (Рекомендуется)

### Linux / macOS

```bash
# 1. Сделайте скрипт исполняемым
chmod +x export-script.sh

# 2. Запустите экспорт (замените путь на свой)
./export-script.sh ~/projects/telegram-chat

# 3. Перейдите в папку проекта
cd ~/projects/telegram-chat

# 4. Установите зависимости
npm install

# 5. Экспортируйте логотип (см. LOGO_EXPORT_INSTRUCTIONS.md)
# Сохраните logo.png в папку public/

# 6. Запустите проект
npm run dev
```

### Windows

```cmd
# 1. Запустите экспорт (замените путь на свой)
export-script.bat C:\projects\telegram-chat

# 2. Перейдите в папку проекта
cd C:\projects\telegram-chat

# 3. Установите зависимости
npm install

# 4. Экспортируйте логотип (см. LOGO_EXPORT_INSTRUCTIONS.md)
# Сохраните logo.png в папку public\

# 5. Запустите проект
npm run dev
```

---

## Метод 2: Ручное копирование

Если скрипты не работают, следуйте инструкциям в **[EXPORT_GUIDE.md](EXPORT_GUIDE.md)**

---

## ⚠️ Важно: Логотип

После экспорта **обязательно** экспортируйте логотип:

1. Откройте **[LOGO_EXPORT_INSTRUCTIONS.md](LOGO_EXPORT_INSTRUCTIONS.md)**
2. Следуйте инструкциям по экспорту
3. Сохраните файл как `public/logo.png`
4. Обновите импорт в `src/components/Logo.tsx`

---

## 📂 Финальная структура проекта

```
telegram-chat/
├── public/
│   └── logo.png                 ⚠️ ДОБАВЬТЕ ЭТОТ ФАЙЛ
├── src/
│   ├── components/
│   │   ├── ui/
│   │   ├── figma/
│   │   └── *.tsx
│   ├── types/
│   ├── utils/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## 🧪 Проверка установки

```bash
# Проверьте, что все зависимости установлены
npm list --depth=0

# Проверьте TypeScript компиляцию
npm run build

# Запустите dev сервер
npm run dev
```

Приложение должно открыться на `http://localhost:5173`

---

## 🔐 Данные для тестирования

### Вход как владелец аккаунта:
```
Телефон: 9998889991111
```

### Гостевой доступ:
```
URL: http://localhost:5173/dosiya888
```

---

## 🐛 Решение проблем

### ❌ Ошибка: "Cannot find module"
- Убедитесь, что все файлы скопированы
- Проверьте пути импортов (должны начинаться с `./` или `../`)

### ❌ Логотип не отображается
- Проверьте, что `public/logo.png` существует
- В `src/components/Logo.tsx` импорт должен быть: `const logoImage = '/logo.png';`

### ❌ Tailwind стили не работают
- Убедитесь, что `@tailwindcss/vite` установлен
- Проверьте `vite.config.ts` - должен быть плагин `tailwindcss()`
- Проверьте, что `globals.css` импортируется в `main.tsx`

### ❌ TypeScript ошибки
```bash
# Очистите кэш и пересоберите
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📚 Дополнительная документация

- **Полный гайд по экспорту:** [EXPORT_GUIDE.md](EXPORT_GUIDE.md)
- **Экспорт логотипа:** [LOGO_EXPORT_INSTRUCTIONS.md](LOGO_EXPORT_INSTRUCTIONS.md)
- **Функциональность приложения:** [README.md](README.md)

---

## 🎯 Следующие шаги

После успешного запуска:

1. **Настройте бэкенд** (опционально)
   - Замените mock данные в `src/utils/mockData.ts`
   - Подключите реальный API

2. **Настройте PWA**
   - Создайте `manifest.json`
   - Настройте Service Worker

3. **Деплой**
   ```bash
   npm run build
   # Загрузите папку dist/ на ваш хостинг
   ```

---

Готово! 🎉 Ваш проект экспортирован и готов к разработке!
