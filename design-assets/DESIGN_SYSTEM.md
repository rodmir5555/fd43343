# 🎨 TG.GO Design System - Полное описание визуального стиля

> Этот документ содержит полное описание дизайн-системы для передачи нейросети

---

## 📐 Общая концепция дизайна

**Стиль:** Modern, минималистичный, Telegram-inspired  
**Настроение:** Дружелюбный, быстрый, профессиональный  
**Цветовая схема:** Фиолетово-синие градиенты с чистым белым фоном  
**Типографика:** Sans-serif, четкая, читаемая  

---

## 🎨 Цветовая палитра

### Основные цвета (Light Mode)

#### Primary Colors
```
Primary (Темный):
  - HEX: #030213
  - RGB: rgb(3, 2, 19)
  - OKLCH: oklch(0.145 0 0)
  - Использование: Основной текст, заголовки, иконки

Primary Foreground (Белый):
  - HEX: #FFFFFF
  - RGB: rgb(255, 255, 255)
  - OKLCH: oklch(1 0 0)
  - Использование: Текст на темном фоне
```

#### Background Colors
```
Background (Белый):
  - HEX: #FFFFFF
  - RGB: rgb(255, 255, 255)
  - Использование: Основной фон приложения

Card Background (Белый):
  - HEX: #FFFFFF
  - RGB: rgb(255, 255, 255)
  - Использование: Фон карточек
```

#### Secondary Colors
```
Secondary (Светло-фиолетовый):
  - HEX: #F3F3F5
  - OKLCH: oklch(0.95 0.0058 264.53)
  - Использование: Вторичные элементы, фон hover

Secondary Foreground:
  - HEX: #030213
  - Использование: Текст на вторичном фоне
```

#### Muted Colors (Приглушенные)
```
Muted (Светло-серый):
  - HEX: #ECECF0
  - RGB: rgb(236, 236, 240)
  - Использование: Неактивные элементы, разделители

Muted Foreground (Серый текст):
  - HEX: #717182
  - RGB: rgb(113, 113, 130)
  - Использование: Второстепенный текст, подписи
```

#### Accent Colors
```
Accent (Светлый акцент):
  - HEX: #E9EBEF
  - RGB: rgb(233, 235, 239)
  - Использование: Акцентные фоны

Input Background:
  - HEX: #F3F3F5
  - RGB: rgb(243, 243, 245)
  - Использование: Фон полей ввода
```

#### Destructive Colors
```
Destructive (Красный):
  - HEX: #D4183D
  - RGB: rgb(212, 24, 61)
  - Использование: Ошибки, удаление

Destructive Foreground:
  - HEX: #FFFFFF
  - Использование: Текст на красном фоне
```

#### Border & Input
```
Border:
  - Color: rgba(0, 0, 0, 0.1)
  - Прозрачность: 10%
  - Использование: Границы карточек, разделители

Input:
  - Background: transparent
  - Placeholder color: #717182

Switch Background:
  - HEX: #CBCED4
  - RGB: rgb(203, 206, 212)
```

### Градиенты

#### Фиолетовый градиент (основной)
```
from-purple-500 to-purple-600
  - From: #A855F7 (rgb(168, 85, 247))
  - To: #9333EA (rgb(147, 51, 234))
  - Направление: diagonal (135deg)
  - Использование: Кнопки, активные элементы
```

#### Синий-фиолетовый градиент (логотип)
```
from-blue-400 to-purple-500
  - From: #60A5FA (rgb(96, 165, 250))
  - To: #A855F7 (rgb(168, 85, 247))
  - Направление: diagonal (135deg)
  - Использование: Логотип glow эффект
```

#### Синий-индиго градиент
```
from-blue-500 to-purple-600
  - From: #3B82F6 (rgb(59, 130, 246))
  - To: #9333EA (rgb(147, 51, 234))
  - Использование: Аватары, декоративные элементы
```

---

## 📝 Типографика

### Шрифтовое семейство
```
Font Family: System UI Stack
  - Primary: -apple-system, BlinkMacSystemFont
  - Fallback: "Segoe UI", Roboto, "Helvetica Neue", Arial
  - Sans-serif: sans-serif
  - Характер: Чистый, современный, хорошо читаемый
```

### Размеры шрифтов
```
Base Font Size: 16px

H1 (Заголовок 1):
  - Font Size: 1.5rem (24px)
  - Font Weight: 500 (Medium)
  - Line Height: 1.5
  - Использование: Главные заголовки страниц

H2 (Заголовок 2):
  - Font Size: 1.25rem (20px)
  - Font Weight: 500 (Medium)
  - Line Height: 1.5
  - Использование: Заголовки секций

H3 (Заголовок 3):
  - Font Size: 1.125rem (18px)
  - Font Weight: 500 (Medium)
  - Line Height: 1.5
  - Использование: Подзаголовки

H4 (Заголовок 4):
  - Font Size: 1rem (16px)
  - Font Weight: 500 (Medium)
  - Line Height: 1.5
  - Использование: Мелкие заголовки

Paragraph (Основной текст):
  - Font Size: 1rem (16px)
  - Font Weight: 400 (Normal)
  - Line Height: 1.5
  - Использование: Тело текста, сообщения

Label (Лейблы):
  - Font Size: 1rem (16px)
  - Font Weight: 500 (Medium)
  - Line Height: 1.5
  - Использование: Подписи к полям

Button (Кнопки):
  - Font Size: 1rem (16px)
  - Font Weight: 500 (Medium)
  - Line Height: 1.5
  - Использование: Текст на кнопках

Input (Поля ввода):
  - Font Size: 1rem (16px)
  - Font Weight: 400 (Normal)
  - Line Height: 1.5
  - Использование: Текст в полях ввода

Small Text (Мелкий текст):
  - Font Size: 0.875rem (14px)
  - Font Weight: 400
  - Использование: Timestamps, подписи

Tiny Text (Крошечный текст):
  - Font Size: 0.75rem (12px)
  - Font Weight: 400
  - Использование: Статусы, метки
```

### Веса шрифтов
```
Normal: 400
Medium: 500
Semi-bold: 600 (для акцентов)
Bold: 700 (редко используется)
```

---

## 🔘 Компоненты UI

### Кнопки

#### Primary Button (Основная кнопка)
```
Background: gradient from-purple-500 to-purple-600
Hover: from-purple-600 to-purple-700
Text Color: #FFFFFF
Font Weight: 500
Padding: 0.5rem 1rem (8px 16px)
Border Radius: 0.625rem (10px)
Transition: all 0.2s ease
Shadow: 0 1px 2px rgba(0, 0, 0, 0.05)
Hover Shadow: 0 4px 6px rgba(168, 85, 247, 0.3)

Состояния:
- Default: Полная непрозрачность
- Hover: Немного темнее, тень увеличивается
- Active: Scale 0.95
- Disabled: Opacity 0.5, cursor not-allowed
```

#### Secondary Button (Вторичная кнопка)
```
Background: #F3F3F5
Hover: #E9EBEF
Text Color: #030213
Font Weight: 500
Padding: 0.5rem 1rem
Border Radius: 0.625rem
Transition: all 0.2s ease

Состояния:
- Hover: Фон темнеет
- Active: Scale 0.98
```

#### Ghost Button (Призрачная кнопка)
```
Background: transparent
Hover: rgba(168, 85, 247, 0.1)
Text Color: #030213
Font Weight: 500
Padding: 0.5rem 1rem
Border Radius: 0.625rem
```

### Поля ввода (Inputs)

#### Text Input
```
Background: #F3F3F5
Border: 1px solid transparent
Hover Border: rgba(0, 0, 0, 0.1)
Focus Border: 2px solid #A855F7
Border Radius: 0.625rem (10px)
Padding: 0.75rem 1rem (12px 16px)
Font Size: 1rem
Transition: all 0.2s ease

Placeholder:
  - Color: #717182
  - Opacity: 0.7

Состояния:
- Default: Светлый фон
- Hover: Легкая граница
- Focus: Фиолетовая граница, outline
- Disabled: Opacity 0.5
- Error: Border red (#D4183D)
```

### Аватары

#### User Avatar (Аватар пользователя)
```
Shape: Circle (border-radius: 50%)
Sizes:
  - Small: 32px × 32px
  - Medium: 40px × 40px
  - Large: 48px × 48px
  - XLarge: 64px × 64px

Border: 2px solid rgba(255, 255, 255, 0.9)
Shadow: 0 2px 4px rgba(0, 0, 0, 0.1)

Fallback (если нет изображения):
  - Background: gradient from-blue-500 to-purple-600
  - Text: Initials (first letter of name)
  - Text Color: #FFFFFF
  - Font Weight: 600
  - Text Transform: Uppercase
```

### Карточки (Cards)

#### Standard Card
```
Background: #FFFFFF
Border: 1px solid rgba(0, 0, 0, 0.1)
Border Radius: 0.75rem (12px)
Padding: 1rem (16px)
Shadow: 0 1px 3px rgba(0, 0, 0, 0.1)
Hover Shadow: 0 4px 6px rgba(0, 0, 0, 0.1)
Transition: all 0.2s ease
```

#### Contact Card / Message Card
```
Background: #FFFFFF
Border: none
Border Radius: 0
Padding: 1rem
Hover Background: #F9FAFB
Cursor: pointer
Transition: background 0.15s ease

Active State:
  - Background: #F3F3F5
```

### Пузыри сообщений (Message Bubbles)

#### Outgoing Message (Исходящее - справа)
```
Background: gradient from-purple-500 to-purple-600
Text Color: #FFFFFF
Border Radius: 1.25rem 1.25rem 0.25rem 1.25rem (20px 20px 4px 20px)
Padding: 0.75rem 1rem (12px 16px)
Max Width: 70%
Shadow: 0 2px 4px rgba(168, 85, 247, 0.2)
Align: flex-end (справа)

Time Stamp:
  - Color: rgba(255, 255, 255, 0.7)
  - Font Size: 0.75rem (12px)
  - Margin Top: 0.25rem
```

#### Incoming Message (Входящее - слева)
```
Background: #F3F3F5
Text Color: #030213
Border Radius: 1.25rem 1.25rem 1.25rem 0.25rem (20px 20px 20px 4px)
Padding: 0.75rem 1rem
Max Width: 70%
Shadow: 0 1px 2px rgba(0, 0, 0, 0.05)
Align: flex-start (слева)

Time Stamp:
  - Color: #717182
  - Font Size: 0.75rem
  - Margin Top: 0.25rem
```

### Composer (Поле ввода сообщений)

```
Container:
  - Background: #FFFFFF
  - Border Top: 1px solid rgba(0, 0, 0, 0.1)
  - Padding: 1rem

Input Area:
  - Background: #F3F3F5
  - Border: 1px solid transparent
  - Border Radius: 1.5rem (24px)
  - Padding: 0.75rem 1rem
  - Min Height: 2.5rem (40px)
  - Max Height: 8rem (128px)
  - Resize: vertical

Send Button:
  - Background: gradient from-purple-500 to-purple-600
  - Shape: Circle (40px × 40px)
  - Icon: Send (arrow)
  - Icon Color: #FFFFFF
  - Hover: Scale 1.05, shadow increase
  - Disabled: Opacity 0.5
```

---

## ✨ Визуальные эффекты

### Тени (Shadows)

```
Small Shadow (карточки):
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

Medium Shadow (hover):
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

Large Shadow (модальные окна):
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);

Colored Shadow (фиолетовый):
  box-shadow: 0 4px 6px rgba(168, 85, 247, 0.3);

Drop Shadow (изображения):
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
```

### Размытие (Blur)

```
Logo Glow:
  filter: blur(2rem);  /* 32px */
  opacity: 0.3;
  transition: opacity 0.3s ease;
  hover-opacity: 0.5;

Backdrop Blur (модальные окна):
  backdrop-filter: blur(8px);
  background: rgba(255, 255, 255, 0.8);
```

### Градиенты

```
Primary Gradient:
  background: linear-gradient(135deg, #A855F7, #9333EA);
  
Logo Glow Gradient:
  background: linear-gradient(135deg, #60A5FA, #A855F7);

Avatar Gradient:
  background: linear-gradient(135deg, #3B82F6, #9333EA);

Subtle Background Gradient:
  background: linear-gradient(180deg, #FFFFFF, #F9FAFB);
```

### Переходы (Transitions)

```
Fast (быстрые взаимодействия):
  transition: all 0.15s ease;
  Использование: Hover на списках контактов

Standard (стандартные):
  transition: all 0.2s ease;
  Использование: Кнопки, инпуты

Slow (плавные):
  transition: all 0.3s ease;
  Использование: Модальные окна, анимации появления

Scale Animation:
  hover: transform: scale(1.05);
  active: transform: scale(0.95);
```

### Скругления (Border Radius)

```
Small: 0.375rem (6px) - мелкие элементы
Medium: 0.625rem (10px) - кнопки, инпуты
Large: 0.75rem (12px) - карточки
XLarge: 1rem (16px) - модальные окна
Round: 1.25rem (20px) - пузыри сообщений
Full: 1.5rem+ (24px+) - composer input
Circle: 50% - аватары, круглые кнопки
```

---

## 📱 Специальные компоненты

### Логотип (Logo)

```
Описание визуала:
  - Форма: Синий бумажный самолетик (paper plane)
  - Стиль: Flat design, minimal
  - Цвет самолетика: Градиент от светло-синего (#60A5FA) к фиолетовому (#A855F7)
  - Текст: "tg.go" под самолетиком (опционально)
  - Размеры: 80px × 80px (small), 112px × 112px (medium), 160px × 160px (large)

Эффекты:
  - Glow: Фиолетово-синее свечение вокруг (blur 32px, opacity 30%)
  - Hover Glow: Увеличение до opacity 50%
  - Hover Scale: transform scale(1.05)
  - Drop Shadow: 0 4px 6px rgba(0, 0, 0, 0.1)

Описание для нейросети:
"Создай минималистичный плоский логотип в виде синего бумажного самолетика. 
Самолетик должен иметь градиент от светло-синего (#60A5FA) сверху слева 
до фиолетового (#A855F7) снизу справа. Стиль: современный, чистый, 
похожий на Telegram. Вокруг самолетика легкое фиолетовое свечение."
```

### Typing Indicator (Индикатор набора)

```
Контейнер:
  - Background: #F3F3F5
  - Border Radius: 1.25rem (20px)
  - Padding: 0.75rem 1rem

Анимация (три точки):
  - Dots: 3 круга
  - Size: 6px × 6px каждый
  - Color: #717182
  - Spacing: 4px между точками
  - Animation: bounce, 1.4s infinite
  - Delay: 0s, 0.2s, 0.4s для каждой точки
```

### Status Indicators (Индикаторы статуса)

```
Online (онлайн):
  - Color: #10B981 (green-500)
  - Size: 10px × 10px
  - Shape: Circle
  - Border: 2px solid #FFFFFF
  - Position: Bottom right of avatar

Read Receipts (прочитано):
  - Icon: Double checkmark (✓✓)
  - Color (unread): #717182
  - Color (read): #A855F7 (purple-500)
  - Size: 14px × 14px
```

---

## 🎭 Специальные визуальные паттерны

### Gradient Button Pattern
```css
.gradient-button {
  background: linear-gradient(135deg, #A855F7, #9333EA);
  border: none;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.625rem;
  font-weight: 500;
  transition: all 0.2s ease;
  box-shadow: 0 2px 4px rgba(168, 85, 247, 0.2);
}

.gradient-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(168, 85, 247, 0.3);
}

.gradient-button:active {
  transform: scale(0.98);
}
```

### Avatar with Gradient Fallback
```css
.avatar-fallback {
  background: linear-gradient(135deg, #3B82F6, #9333EA);
  color: white;
  font-weight: 600;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

### Message Bubble Pattern
```css
.message-bubble-outgoing {
  background: linear-gradient(135deg, #A855F7, #9333EA);
  color: white;
  border-radius: 1.25rem 1.25rem 0.25rem 1.25rem;
  padding: 0.75rem 1rem;
  max-width: 70%;
  box-shadow: 0 2px 4px rgba(168, 85, 247, 0.2);
}

.message-bubble-incoming {
  background: #F3F3F5;
  color: #030213;
  border-radius: 1.25rem 1.25rem 1.25rem 0.25rem;
  padding: 0.75rem 1rem;
  max-width: 70%;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}
```

---

## 📐 Layout & Spacing

### Spacing Scale
```
xs: 0.25rem (4px)
sm: 0.5rem (8px)
md: 1rem (16px)
lg: 1.5rem (24px)
xl: 2rem (32px)
2xl: 3rem (48px)
3xl: 4rem (64px)
```

### Container Widths
```
Mobile: 100% (до 768px)
Tablet: 768px
Desktop: 1024px - два столбца:
  - Contacts Sidebar: 320px
  - Chat Area: flex-1 (остальное)
```

### Z-Index Layers
```
Base: 0
Dropdown: 10
Sticky: 20
Modal Backdrop: 40
Modal Content: 50
Tooltip: 60
Toast: 70
```

---

## 🌙 Dark Mode (для справки)

> Проект в основном использует Light Mode, но есть поддержка темной темы

```
Background: oklch(0.145 0 0) - очень темный
Foreground: oklch(0.985 0 0) - почти белый
Card: темный фон
Borders: oklch(0.269 0 0) - темно-серый
```

---

## 📦 Экспорт для нейросети

### Ключевые характеристики дизайна:

1. **Цветовая схема**: Фиолетово-синяя (#A855F7, #9333EA) на белом фоне (#FFFFFF)
2. **Градиенты**: 135deg diagonal, от светлого к темному
3. **Скругления**: Преимущественно 10-20px для современного вида
4. **Тени**: Легкие, ненавязчивые, часто цветные (фиолетовые)
5. **Типографика**: System UI, 16px base, medium weight для заголовков
6. **Анимации**: Smooth transitions 0.2s, hover effects с scale и shadow
7. **Пузыри сообщений**: Асимметричные скругления (один угол острый)
8. **Аватары**: Круглые с градиентным fallback
9. **Логотип**: Синий бумажный самолетик с фиолетовым glow
10. **Общий стиль**: Минимализм, чистота, современность, Telegram-inspired
