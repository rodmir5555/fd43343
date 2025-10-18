# 🧩 Визуальное описание всех компонентов

> Детальное описание каждого компонента для передачи нейросети

---

## 📄 LoginPage (Страница входа)

### Общая композиция:
```
Layout: Centered, vertical flex
Background: White (#FFFFFF)
Alignment: Center horizontally и vertically
Padding: 2rem (32px)
```

### Элементы:

#### 1. Логотип
```
Position: Top center
Size: 112×112px (medium)
Glow Effect: Фиолетово-синее свечение
Margin Bottom: 2rem (32px)
```

#### 2. Заголовок "Welcome to TG.GO"
```
Font Size: 1.5rem (24px)
Font Weight: 500 (Medium)
Color: #030213 (темный)
Text Align: Center
Margin Bottom: 0.5rem (8px)
```

#### 3. Подзаголовок "Enter your phone number to continue"
```
Font Size: 1rem (16px)
Font Weight: 400 (Normal)
Color: #717182 (серый)
Text Align: Center
Margin Bottom: 2rem (32px)
```

#### 4. Форма входа
```
Container:
  - Max Width: 400px
  - Background: White
  - Padding: 2rem
  - Border Radius: 0.75rem (12px)
  - Box Shadow: 0 1px 3px rgba(0, 0, 0, 0.1)

Phone Input:
  - Background: #F3F3F5
  - Border: 1px solid transparent
  - Focus Border: 2px solid #A855F7
  - Border Radius: 0.625rem (10px)
  - Padding: 0.75rem 1rem
  - Font Size: 1rem
  - Placeholder: "Phone number"
  - Type: tel

Sign In Button:
  - Background: gradient from-purple-500 to-purple-600
  - Color: White
  - Padding: 0.75rem 1.5rem
  - Border Radius: 0.625rem
  - Font Weight: 500
  - Width: 100%
  - Margin Top: 1rem
  - Hover: Shadow увеличивается
  - Disabled: Opacity 0.5
```

---

## 📋 ContactList (Список контактов)

### Общая композиция:
```
Layout: Vertical stack
Background: White (#FFFFFF)
Height: 100vh
Overflow: Scroll
```

### Элементы:

#### 1. Account Info Header
```
Container:
  - Background: White
  - Border Bottom: 1px solid rgba(0, 0, 0, 0.1)
  - Padding: 1.5rem (24px)

Layout:
  - Display: Flex, horizontal
  - Gap: 1rem (16px)
  - Align Items: Center

Avatar:
  - Size: 64×64px
  - Border Radius: 50% (круг)
  - Background: gradient from-blue-500 to-purple-600
  - Fallback: Initials белым цветом

Info Column:
  - Display: Flex, vertical
  - Gap: 0.25rem (4px)

Name:
  - Font Size: 1.125rem (18px)
  - Font Weight: 500
  - Color: #030213

Phone:
  - Font Size: 0.875rem (14px)
  - Color: #717182

Nickname:
  - Font Size: 0.75rem (12px)
  - Color: #717182
  - Prefix: "@"
```

#### 2. "CONTACTS" Section Label
```
Font Size: 0.75rem (12px)
Font Weight: 600
Color: #717182
Text Transform: Uppercase
Letter Spacing: 0.05em
Padding: 1rem 1.5rem
Background: #F9FAFB
```

#### 3. Contact Rows (список контактов)
```
Container per contact:
  - Background: White
  - Border Bottom: 1px solid rgba(0, 0, 0, 0.05)
  - Padding: 1rem 1.5rem
  - Cursor: pointer
  - Hover: Background #F9FAFB
  - Transition: 0.15s ease

Layout: Flex horizontal
Gap: 1rem
Align Items: Center

Avatar (левая часть):
  - Size: 48×48px
  - Border Radius: 50%
  - Background: gradient or image

Content (средняя часть):
  - Flex: 1 (занимает все пространство)
  
  Name:
    - Font Size: 1rem (16px)
    - Font Weight: 500
    - Color: #030213
  
  Last Message Preview:
    - Font Size: 0.875rem (14px)
    - Color: #717182
    - Max Lines: 1
    - Overflow: Ellipsis

Meta (правая часть):
  - Align: Top right
  
  Timestamp:
    - Font Size: 0.75rem (12px)
    - Color: #717182
  
  Unread Badge:
    - Background: gradient from-purple-500 to-purple-600
    - Color: White
    - Size: 20×20px
    - Border Radius: 50% (круг)
    - Font Size: 0.75rem
    - Font Weight: 600
    - Centered text
```

---

## 💬 ChatScreen (Экран чата)

### Общая композиция:
```
Layout: Flex vertical
Height: 100vh
Background: White (#FFFFFF)
```

### Элементы:

#### 1. Chat Header (Шапка чата)
```
Container:
  - Background: White
  - Border Bottom: 1px solid rgba(0, 0, 0, 0.1)
  - Padding: 1rem 1.5rem
  - Height: auto
  - Box Shadow: 0 1px 2px rgba(0, 0, 0, 0.05)

Layout: Flex horizontal
Align Items: Center
Gap: 1rem

Back Button:
  - Size: 40×40px
  - Background: Transparent
  - Hover: Background rgba(0, 0, 0, 0.05)
  - Icon: ChevronLeft (стрелка влево)
  - Icon Size: 20px
  - Color: #030213
  - Border Radius: 50%

Avatar:
  - Size: 40×40px
  - Border Radius: 50%

Peer Info:
  - Flex: 1
  
  Name:
    - Font Size: 1rem (16px)
    - Font Weight: 500
    - Color: #030213
  
  Status:
    - Font Size: 0.875rem (14px)
    - Color: #717182
    - Examples: "online", "last seen recently", "typing..."

Action Buttons (правая часть):
  - Icon Buttons
  - Size: 40×40px each
  - Background: Transparent
  - Hover: Background rgba(0, 0, 0, 0.05)
  - Icons: Search, More (три точки)
```

#### 2. Messages Area (Область сообщений)
```
Container:
  - Flex: 1 (занимает все пространство)
  - Overflow: Scroll
  - Padding: 1.5rem
  - Background: White or subtle gradient

Date Divider:
  - Text Align: Center
  - Font Size: 0.75rem (12px)
  - Color: #717182
  - Margin: 1.5rem 0
  - Line with text in center
```

#### 3. Incoming Message Bubble (Входящее)
```
Container:
  - Align: Flex-start (слева)
  - Max Width: 70%
  - Margin Bottom: 0.5rem

Bubble:
  - Background: #F3F3F5
  - Color: #030213
  - Border Radius: 1.25rem 1.25rem 1.25rem 0.25rem
    (20px 20px 20px 4px - острый угол слева-низ)
  - Padding: 0.75rem 1rem (12px 16px)
  - Box Shadow: 0 1px 2px rgba(0, 0, 0, 0.05)

Message Text:
  - Font Size: 1rem (16px)
  - Line Height: 1.5
  - Word Wrap: Break-word

Timestamp:
  - Font Size: 0.75rem (12px)
  - Color: #717182
  - Margin Top: 0.25rem
  - Align: Right

Media (если есть):
  - Border Radius: 0.75rem (12px)
  - Max Width: 300px
  - Margin Bottom: 0.5rem
```

#### 4. Outgoing Message Bubble (Исходящее)
```
Container:
  - Align: Flex-end (справа)
  - Max Width: 70%
  - Margin Bottom: 0.5rem

Bubble:
  - Background: gradient from-purple-500 to-purple-600
  - Color: White (#FFFFFF)
  - Border Radius: 1.25rem 1.25rem 0.25rem 1.25rem
    (20px 20px 4px 20px - острый угол справа-низ)
  - Padding: 0.75rem 1rem
  - Box Shadow: 0 2px 4px rgba(168, 85, 247, 0.2)

Message Text:
  - Font Size: 1rem
  - Line Height: 1.5
  - Color: White

Timestamp + Status:
  - Font Size: 0.75rem
  - Color: rgba(255, 255, 255, 0.7)
  - Margin Top: 0.25rem
  - Display: Flex, horizontal
  - Gap: 0.25rem
  - Align: Right

Read Status Icons:
  - Icon: Checkmark (одинарный/двойной)
  - Size: 14×14px
  - Color: rgba(255, 255, 255, 0.7) or White (если прочитано)
```

#### 5. Typing Indicator
```
Container:
  - Align: Flex-start (слева)
  - Max Width: 70%

Bubble:
  - Background: #F3F3F5
  - Border Radius: 1.25rem (20px)
  - Padding: 0.75rem 1rem
  - Display: Flex, horizontal
  - Gap: 0.25rem (4px)

Dots (3 шт):
  - Size: 6×6px каждая
  - Background: #717182
  - Border Radius: 50% (круги)
  - Animation: Bounce
  - Duration: 1.4s
  - Infinite loop
  - Stagger: 0s, 0.2s, 0.4s для каждой
```

---

## ✏️ Composer (Поле ввода сообщений)

### Общая композиция:
```
Container:
  - Background: White
  - Border Top: 1px solid rgba(0, 0, 0, 0.1)
  - Padding: 1rem 1.5rem
  - Position: Fixed bottom or sticky

Layout: Flex horizontal
Gap: 0.75rem (12px)
Align Items: End
```

### Элементы:

#### 1. Attach Button (кнопка прикрепить)
```
Size: 40×40px
Background: Transparent
Hover: Background rgba(0, 0, 0, 0.05)
Border Radius: 50%
Icon: Paperclip or Plus
Icon Size: 20px
Color: #717182
```

#### 2. Message Input (поле ввода)
```
Flex: 1 (занимает все место)
Background: #F3F3F5
Border: 1px solid transparent
Focus Border: 1px solid #A855F7
Border Radius: 1.5rem (24px)
Padding: 0.75rem 1rem
Font Size: 1rem
Min Height: 2.5rem (40px)
Max Height: 8rem (128px)
Resize: vertical
Placeholder: "Message"
Placeholder Color: #717182

Focus State:
  - Border: #A855F7
  - Outline: 2px solid rgba(168, 85, 247, 0.2)
```

#### 3. Send Button (кнопка отправить)
```
Size: 40×40px
Background: gradient from-purple-500 to-purple-600
Border Radius: 50% (круг)
Icon: Send (стрелка вправо или бумажный самолетик)
Icon Size: 18px
Icon Color: White
Box Shadow: 0 2px 4px rgba(168, 85, 247, 0.3)

Hover:
  - Transform: scale(1.05)
  - Shadow: 0 4px 6px rgba(168, 85, 247, 0.4)

Active:
  - Transform: scale(0.95)

Disabled:
  - Opacity: 0.5
  - Cursor: not-allowed
  - Background: Gray gradient
```

---

## 🖼️ MediaGallery (Галерея медиа)

### Общая композиция:
```
Container:
  - Position: Fixed
  - Background: rgba(0, 0, 0, 0.9)
  - Z-Index: 50
  - Top, Left, Right, Bottom: 0
  - Display: Flex, center
```

### Элементы:

#### 1. Close Button
```
Position: Absolute top-right
Top: 1rem (16px)
Right: 1rem
Size: 40×40px
Background: rgba(255, 255, 255, 0.1)
Hover: rgba(255, 255, 255, 0.2)
Border Radius: 50%
Icon: X (крестик)
Icon Color: White
Z-Index: 60
```

#### 2. Image Display
```
Max Width: 90vw
Max Height: 90vh
Object Fit: Contain
Border Radius: 0.75rem (12px)
Box Shadow: 0 10px 40px rgba(0, 0, 0, 0.5)
```

#### 3. Navigation Arrows (если несколько изображений)
```
Previous/Next Buttons:
  - Position: Absolute left/right
  - Size: 48×48px
  - Background: rgba(255, 255, 255, 0.1)
  - Hover: rgba(255, 255, 255, 0.2)
  - Border Radius: 50%
  - Icon: ChevronLeft / ChevronRight
  - Icon Color: White
  - Padding: 1rem
```

#### 4. Caption (если есть)
```
Position: Absolute bottom
Background: rgba(0, 0, 0, 0.7)
Backdrop Filter: blur(8px)
Color: White
Padding: 1rem 1.5rem
Border Radius: 0.75rem 0.75rem 0 0
Max Width: 90%
```

---

## ➕ AddToContactsCard (Карточка добавления в контакты)

### Общая композиция:
```
Container:
  - Background: #F9FAFB
  - Border: 1px solid rgba(0, 0, 0, 0.1)
  - Border Radius: 0.75rem (12px)
  - Padding: 1rem (16px)
  - Margin: 1rem 0
```

### Элементы:

#### 1. Icon
```
Size: 48×48px
Background: gradient from-purple-500 to-purple-600
Border Radius: 50%
Icon: UserPlus (человек с плюсом)
Icon Color: White
Icon Size: 24px
Margin Bottom: 0.75rem
Display: Flex, center
```

#### 2. Title
```
Font Size: 1rem (16px)
Font Weight: 500
Color: #030213
Margin Bottom: 0.25rem
```

#### 3. Description
```
Font Size: 0.875rem (14px)
Color: #717182
Margin Bottom: 1rem
Line Height: 1.5
```

#### 4. Add Button
```
Background: gradient from-purple-500 to-purple-600
Color: White
Padding: 0.5rem 1rem
Border Radius: 0.625rem (10px)
Font Size: 0.875rem
Font Weight: 500
Width: 100%
Hover: Shadow увеличивается
```

---

## 📝 PersonalInfo (Личная информация)

### Общая композиция:
```
Container:
  - Background: White
  - Padding: 1.5rem (24px)
  - Border Bottom: 1px solid rgba(0, 0, 0, 0.1)
```

### Элементы:

#### 1. Avatar Section
```
Container:
  - Display: Flex, center
  - Margin Bottom: 1rem

Avatar:
  - Size: 80×80px
  - Border Radius: 50%
  - Border: 3px solid rgba(168, 85, 247, 0.2)
  - Cursor: pointer
  - Hover: Border color увеличивается

Edit Overlay (при hover):
  - Position: Absolute
  - Background: rgba(0, 0, 0, 0.5)
  - Icon: Camera
  - Icon Color: White
```

#### 2. Editable Fields
```
Container per field:
  - Margin Bottom: 1rem

Label:
  - Font Size: 0.75rem (12px)
  - Color: #717182
  - Text Transform: Uppercase
  - Margin Bottom: 0.25rem

Input:
  - Background: #F3F3F5
  - Border: 1px solid transparent
  - Focus Border: 1px solid #A855F7
  - Border Radius: 0.625rem
  - Padding: 0.75rem 1rem
  - Font Size: 1rem
  - Width: 100%

Edit Icon:
  - Position: Absolute right
  - Size: 20×20px
  - Color: #717182
```

---

## 📱 PWACard (PWA установка)

### Общая композиция:
```
Container:
  - Background: Linear gradient 135deg
    from rgba(168, 85, 247, 0.1) 
    to rgba(96, 165, 250, 0.1)
  - Border: 1px solid rgba(168, 85, 247, 0.2)
  - Border Radius: 0.75rem (12px)
  - Padding: 1.5rem
  - Margin: 1rem 0
```

### Элементы:

#### 1. Icon
```
Size: 48×48px
Background: gradient from-purple-500 to-purple-600
Border Radius: 0.75rem (не круг!)
Icon: Download or Smartphone
Icon Color: White
Margin Bottom: 1rem
```

#### 2. Title
```
Font Size: 1.125rem (18px)
Font Weight: 500
Color: #030213
Margin Bottom: 0.5rem
```

#### 3. Description
```
Font Size: 0.875rem (14px)
Color: #717182
Margin Bottom: 1rem
Line Height: 1.5
```

#### 4. Install Button
```
Background: gradient from-purple-500 to-purple-600
Color: White
Padding: 0.75rem 1.5rem
Border Radius: 0.625rem
Font Weight: 500
Width: 100%
Box Shadow: 0 2px 4px rgba(168, 85, 247, 0.2)
```

---

## 💎 PremiumModal (Премиум модальное окно)

### Общая композиция:
```
Backdrop:
  - Position: Fixed, full screen
  - Background: rgba(0, 0, 0, 0.5)
  - Backdrop Filter: blur(4px)
  - Z-Index: 50

Modal Container:
  - Background: White
  - Border Radius: 1rem (16px)
  - Padding: 2rem (32px)
  - Max Width: 400px
  - Box Shadow: 0 20px 60px rgba(0, 0, 0, 0.3)
  - Position: Center of screen
```

### Элементы:

#### 1. Close Button
```
Position: Absolute top-right
Top: 1rem
Right: 1rem
Size: 32×32px
Background: Transparent
Hover: Background rgba(0, 0, 0, 0.05)
Icon: X
Icon Color: #717182
```

#### 2. Icon
```
Size: 64×64px
Background: gradient from-purple-500 to-purple-600
Border Radius: 50%
Icon: Crown or Star
Icon Color: White
Margin: 0 auto 1.5rem
Display: Flex, center
```

#### 3. Title
```
Font Size: 1.5rem (24px)
Font Weight: 500
Color: #030213
Text Align: Center
Margin Bottom: 0.5rem
```

#### 4. Description
```
Font Size: 1rem (16px)
Color: #717182
Text Align: Center
Margin Bottom: 1.5rem
Line Height: 1.5
```

#### 5. Features List
```
Container:
  - List style: none
  - Padding: 0
  - Margin Bottom: 1.5rem

Item:
  - Display: Flex, horizontal
  - Gap: 0.75rem
  - Margin Bottom: 0.75rem

Icon (checkmark):
  - Size: 20×20px
  - Color: #10B981 (green)

Text:
  - Font Size: 0.875rem
  - Color: #030213
```

#### 6. Action Button
```
Background: gradient from-purple-500 to-purple-600
Color: White
Padding: 0.75rem 1.5rem
Border Radius: 0.625rem
Font Weight: 500
Width: 100%
Font Size: 1rem
```

---

## 📊 Специальные элементы

### Unread Badge (Бейдж непрочитанных)
```
Size: 20×20px (минимум)
Background: gradient from-purple-500 to-purple-600
Color: White
Border Radius: 10px (pill shape)
Font Size: 0.75rem (12px)
Font Weight: 600
Padding: 0.125rem 0.5rem
Text Align: Center
Min Width: 20px
```

### Online Indicator (Индикатор онлайн)
```
Size: 12×12px
Background: #10B981 (green-500)
Border: 2px solid White
Border Radius: 50%
Position: Absolute (bottom-right of avatar)
Box Shadow: 0 0 0 2px rgba(16, 185, 129, 0.2)
```

### Skeleton Loader (Загрузка)
```
Background: Linear gradient shimmer
  from #F3F3F5 to #E9EBEF and back
Border Radius: 0.375rem (6px)
Animation: Pulse or shimmer
Duration: 1.5s
Infinite loop
```

---

## 🎨 Резюме визуального стиля

### Ключевые характеристики:

1. **Цвета**: Фиолетово-синие градиенты на белом
2. **Скругления**: 10-20px для мягкости
3. **Тени**: Легкие, ненавязчивые
4. **Типографика**: System UI, 16px base
5. **Анимации**: Плавные, 0.2s
6. **Пространство**: Щедрые отступы (16-24px)
7. **Контраст**: Четкий, но не резкий
8. **Иерархия**: Ясная через размер и вес шрифта

### Основные паттерны:

- Градиентные кнопки для действий
- Круглые аватары с градиентным fallback
- Асимметричные пузыри сообщений
- Легкие тени для глубины
- Hover эффекты через opacity и scale
- Consistent spacing (8px grid)
