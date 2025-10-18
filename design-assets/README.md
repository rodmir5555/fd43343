# 🎨 Design Assets - Визуальные ресурсы TG.GO

Эта папка содержит полное описание дизайн-системы приложения для передачи нейросетям и дизайнерам.

---

## 📁 Содержимое папки

### 1. 📘 DESIGN_SYSTEM.md
**Полное описание дизайн-системы**

Содержит:
- Цветовая палитра (Light & Dark mode)
- Типографика (шрифты, размеры, веса)
- Компоненты UI (кнопки, инпуты, карточки)
- Визуальные эффекты (тени, blur, градиенты)
- Spacing и Layout система
- CSS паттерны

**Используйте для:** Понимания всей визуальной системы

---

### 2. 🖼️ LOGO_DESCRIPTION.md
**Детальное описание логотипа**

Содержит:
- Визуальное описание логотипа
- Цветовая схема градиента
- Размеры и пропорции
- Эффекты (glow, shadow)
- AI промпты для генерации логотипа
- SVG код (шаблон)
- Варианты (монохром, размеры)

**Используйте для:** Генерации логотипа через AI (Midjourney, DALL-E)

---

### 3. 🧩 COMPONENTS_VISUAL.md
**Визуальное описание всех компонентов**

Содержит детальное описание:
- LoginPage (страница входа)
- ContactList (список контактов)
- ChatScreen (экран чата)
- MessageBubble (пузыри сообщений)
- Composer (поле ввода)
- MediaGallery (галерея)
- AddToContactsCard
- PersonalInfo
- PWACard
- PremiumModal
- Специальные элементы (badges, indicators)

**Используйте для:** Воссоздания отдельных компонентов

---

### 4. 📦 design-tokens.json
**Токены дизайна в JSON формате**

Содержит:
- Colors (все цвета в HEX/RGB)
- Gradients (все градиенты с углами)
- Typography (шрифты, размеры, веса)
- Spacing (отступы и margins)
- BorderRadius (скругления)
- Shadows (тени)
- Blur (размытие)
- Transitions (переходы)
- Z-Index (слои)
- Components (параметры компонентов)
- Animation (анимации)
- Breakpoints (точки останова)
- Layout (размеры макета)

**Используйте для:** Импорта в Figma, передачи разработчикам

---

### 5. 🤖 AI_PROMPTS.md
**Готовые промпты для AI**

Содержит:
- Промпт для генерации логотипа
- Промпт для UI компонентов
- Промпт для message bubbles
- Промпт для кнопок
- Промпт для аватаров
- Комплексный промпт для всего приложения
- Промпт для цветовой палитры
- Промпт для spacing
- Промпт для анимаций
- Промпт для иконок
- Полный промпт для разработчика
- Чек-лист проверки

**Используйте для:** Передачи нейросетям (ChatGPT, Claude, Midjourney)

---

### 6. 📝 CSS_EXTRACT.md
**Извлеченные CSS стили**

Содержит:
- CSS Custom Properties (переменные)
- Light & Dark mode styles
- Tailwind theme extensions
- Base styles и typography
- Конвертация OKLCH в HEX/RGB
- Практические примеры кода
- Font size, spacing, radius scales
- Shadows и transitions

**Используйте для:** Прямого копирования CSS в ваш проект

---

### 7. 📄 README.md (этот файл)
**Навигация по design assets**

---

## 🚀 Как использовать эти ресурсы

### Для генерации логотипа:

1. Откройте `LOGO_DESCRIPTION.md`
2. Скопируйте промпт из секции "Промпт для Midjourney/DALL-E"
3. Вставьте в Midjourney, DALL-E, или Stable Diffusion
4. Сгенерируйте логотип размером 1024×1024px
5. Сохраните как `logo.png` с прозрачным фоном

### Для воссоздания дизайна через AI:

1. Откройте `AI_PROMPTS.md`
2. Выберите нужный промпт (комплексный или по компонентам)
3. Скопируйте промпт целиком
4. Передайте в ChatGPT/Claude с запросом:
   ```
   "Воссоздай UI приложения на основе этого описания:
   [вставить промпт]"
   ```
5. Дополнительно прикрепите `design-tokens.json` для точности

### Для ручного воссоздания:

1. Прочитайте `DESIGN_SYSTEM.md` для общего понимания
2. Используйте `design-tokens.json` для точных значений
3. Следуйте описаниям в `COMPONENTS_VISUAL.md` для каждого компонента
4. Проверяйте цвета, spacing, shadows по токенам

### Для импорта в Figma:

1. Откройте `design-tokens.json`
2. Используйте плагин "Design Tokens" для Figma
3. Импортируйте все токены
4. Создавайте компоненты на основе `COMPONENTS_VISUAL.md`

---

## 📊 Структура визуальной системы

```
TG.GO Design System
│
├── 🎨 Colors
│   ├── Primary (Purple gradient)
│   ├── Background (White, Light grays)
│   ├── Text (Dark, Gray)
│   └── Semantic (Success, Error)
│
├── 📝 Typography
│   ├── Font Family (System UI)
│   ├── Font Sizes (12-24px)
│   ├── Font Weights (400-700)
│   └── Line Heights (1.5)
│
├── 📐 Spacing
│   ├── Scale (4px base unit)
│   ├── Padding (16-24px typical)
│   └── Margins (8-32px)
│
├── 🔘 Components
│   ├── Buttons (Gradient, Secondary, Ghost)
│   ├── Inputs (Rounded, Light bg)
│   ├── Cards (White, Subtle shadow)
│   ├── Avatars (Circular, Gradient fallback)
│   ├── Message Bubbles (Asymmetric corners)
│   └── Special (Logo, PWA, Premium)
│
├── ✨ Effects
│   ├── Shadows (Light, Purple-tinted)
│   ├── Gradients (135deg diagonal)
│   ├── Blur (Logo glow, Backdrop)
│   └── Transitions (0.2s smooth)
│
└── 📱 Layout
    ├── Desktop (Sidebar + Chat)
    ├── Mobile (Stacked screens)
    └── Responsive (768px breakpoint)
```

---

## 🎯 Ключевые характеристики дизайна

### Цвета
- **Primary:** Purple gradient (#A855F7 → #9333EA)
- **Background:** Clean white (#FFFFFF)
- **Accents:** Blue-purple (#60A5FA, #A855F7)

### Форма
- **Border Radius:** 10-20px (modern, rounded)
- **Message Bubbles:** Asymmetric corners (один острый угол)
- **Avatars:** Perfect circles (50% radius)

### Тени
- **Light:** Subtle, barely visible
- **Purple-tinted:** На primary элементах
- **Depth:** Создает легкую глубину без перегруженности

### Типографика
- **Font:** System UI (native on each platform)
- **Base Size:** 16px
- **Hierarchy:** Clear через size and weight

### Анимации
- **Speed:** Fast (0.15s) to Standard (0.2s)
- **Easing:** Smooth ease function
- **Effects:** Hover scales, fades, shadows

### Spacing
- **Generous:** Много белого пространства
- **Consistent:** 16px base grid
- **Breathing:** Элементы не сжаты

---

## 📦 Что НЕ включено

### Изображения
- ❌ Логотип в PNG/SVG (нужно сгенерировать)
- ❌ Скриншоты приложения
- ❌ Аватары пользователей
- ❌ Примеры медиа контента

### Причина
Файлы логотипа и изображений импортируются через `figma:asset` пути,
которые работают только в Figma Make. Используйте описания для генерации.

---

## 🔄 Процесс работы с design assets

```
1. Изучите DESIGN_SYSTEM.md
   ↓
2. Откройте design-tokens.json
   ↓
3. Выберите компонент в COMPONENTS_VISUAL.md
   ↓
4. Используйте промпт из AI_PROMPTS.md
   ↓
5. Сгенерируйте через AI или создайте вручную
   ↓
6. Проверьте по чек-листу
   ↓
7. Готово! ✅
```

---

## 🎨 Генерация ассетов

### Логотип (обязательно)
```bash
Инструмент: Midjourney / DALL-E / Stable Diffusion
Промпт: См. LOGO_DESCRIPTION.md
Размер: 1024×1024px
Формат: PNG с прозрачностью
Сохранить как: public/logo.png
```

### Иконки (опционально)
```bash
Используйте: Lucide React (уже в проекте)
Или: Heroicons, Phosphor Icons
Стиль: Outline (stroke-based)
Размер: 20px × 20px
```

### Аватары (для демо)
```bash
Инструмент: UI Faces, Pravatar, Unsplash
Размеры: 32px, 40px, 48px, 64px, 80px
Fallback: Градиентные круги с инициалами
```

---

## ✅ Чек-лист готовности дизайна

Проверьте, что все элементы соответствуют спецификации:

### Цвета
- [ ] Purple gradient #A855F7 → #9333EA для primary
- [ ] White #FFFFFF для backgrounds
- [ ] #717182 для secondary text
- [ ] #030213 для primary text

### Типографика
- [ ] System UI font используется
- [ ] 16px base font size
- [ ] Line height 1.5
- [ ] Font weights: 400, 500, 600

### Spacing
- [ ] 16px base grid
- [ ] Padding 16-24px для компонентов
- [ ] Consistent gaps между элементами

### Компоненты
- [ ] Buttons имеют градиент
- [ ] Inputs имеют light gray background
- [ ] Message bubbles асимметричные
- [ ] Avatars круглые с fallback
- [ ] Shadows легкие и фиолетовые

### Эффекты
- [ ] Transitions 0.2s smooth
- [ ] Hover effects плавные
- [ ] Shadows не перегружены
- [ ] Animations ненавязчивые

### Layout
- [ ] Responsive (mobile/desktop)
- [ ] Sidebar 320px на desktop
- [ ] Spacing generous
- [ ] Components aligned

---

## 💡 Советы по использованию

### Для AI генерации:
1. Используйте комплексные промпты
2. Уточняйте цвета в HEX формате
3. Указывайте точные размеры
4. Прикрепляйте design-tokens.json
5. Проверяйте результат по чек-листу

### Для ручного воссоздания:
1. Начните с design tokens
2. Создайте color palette в вашем инструменте
3. Настройте typography styles
4. Воссоздавайте компоненты по одному
5. Тестируйте responsive поведение

### Для команды:
1. Поделитесь всей папкой design-assets
2. Убедитесь, что все читали DESIGN_SYSTEM.md
3. Используйте design-tokens.json как источник истины
4. Ссылайтесь на компоненты по названиям из COMPONENTS_VISUAL.md

---

## 📞 Связанные файлы

В корне проекта также есть:
- `/styles/globals.css` - Реальные CSS переменные
- `/components/*.tsx` - Реализация компонентов
- `/types/index.ts` - TypeScript типы

Эти файлы дополняют документацию в design-assets.

---

## 🎓 Обучение

### Если вы новичок в дизайн-системах:
1. Начните с **DESIGN_SYSTEM.md** - общий обзор
2. Изучите **design-tokens.json** - конкретные значения
3. Посмотрите **COMPONENTS_VISUAL.md** - примеры применения
4. Используйте **AI_PROMPTS.md** для быстрого старта

### Если вы опытный дизайнер:
1. Импортируйте **design-tokens.json** в ваш инструмент
2. Ознакомьтесь с **COMPONENTS_VISUAL.md** для деталей
3. Используйте **DESIGN_SYSTEM.md** как референс

### Если вы AI модель:
1. Прочитайте всю папку целиком
2. Используйте **design-tokens.json** для точных значений
3. Следуйте структуре из **COMPONENTS_VISUAL.md**
4. Применяйте принципы из **DESIGN_SYSTEM.md**

---

## ✨ Итоговые рекомендации

**Для полного воссоздания приложения передайте нейросети:**

1. Этот README (навигация)
2. DESIGN_SYSTEM.md (полная система)
3. design-tokens.json (точные значения)
4. COMPONENTS_VISUAL.md (детали компонентов)
5. AI_PROMPTS.md (готовые промпты)
6. LOGO_DESCRIPTION.md (для логотипа)

**Дополнительно (для контекста):**
- /styles/globals.css (реальный CSS)
- /README.md (функциональность приложения)
- Скриншоты (если сделаете)

С этим набором любая нейросеть или дизайнер сможет воссоздать
приложение с максимальной точностью! 🎨

---

**Готово к использованию!** 🚀
