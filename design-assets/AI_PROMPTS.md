# 🤖 AI Промпты для воссоздания дизайна

> Готовые промпты для передачи нейросетям (ChatGPT, Claude, Midjourney, DALL-E, Stable Diffusion)

---

## 🎨 Промпт для генерации логотипа

### Для Midjourney / DALL-E / Stable Diffusion:

```
Create a minimalist flat design logo icon of a paper airplane. 
Style: Modern, clean, similar to Telegram icon but unique. 
Colors: Diagonal gradient from light blue (#60A5FA) at top-left 
to vibrant purple (#A855F7) at bottom-right, 135 degree angle. 
Shape: Simple geometric paper plane pointing up-right diagonally. 
Background: Transparent or white. No 3D effects, no shadows on 
the icon itself. Flat 2D style, sharp clean lines. Professional 
tech/SaaS aesthetic. Vector-like appearance. High quality 1024x1024px.

Keywords: flat design, minimalist, paper airplane, blue purple 
gradient, tech logo, clean geometry, 2D icon
```

### Короткая версия:

```
Flat design paper airplane logo, blue to purple gradient 
(#60A5FA → #A855F7), diagonal 135°, pointing up-right, 
minimalist, clean lines, transparent background, 1024x1024px
```

---

## 🖼️ Промпт для UI компонентов

### Общий стиль интерфейса:

```
Design a modern chat application UI in the style of Telegram. 
Color scheme: Purple gradient (#A855F7 to #9333EA) for primary 
actions, white background (#FFFFFF), light gray (#F3F3F5) for 
secondary elements. Typography: System UI font, 16px base size. 
Style: Minimalist, clean, spacious, friendly. Buttons have 
purple gradient backgrounds with subtle shadows. Message bubbles: 
asymmetric rounded corners (20px radius with one sharp corner). 
Avatars: Circular with gradient fallbacks. Overall aesthetic: 
Modern, professional, Telegram-inspired but with purple theme.
```

---

## 💬 Промпт для Message Bubbles

```
Design chat message bubbles for a messaging app:

Outgoing (right side):
- Background: Purple gradient from #A855F7 to #9333EA (135deg)
- Text: White (#FFFFFF)
- Border radius: 20px 20px 4px 20px (bottom-right corner sharp)
- Padding: 12px 16px
- Shadow: Subtle purple glow 0 2px 4px rgba(168, 85, 247, 0.2)
- Max width: 70% of container

Incoming (left side):
- Background: Light gray (#F3F3F5)
- Text: Dark (#030213)
- Border radius: 20px 20px 20px 4px (bottom-left corner sharp)
- Padding: 12px 16px
- Shadow: Very subtle 0 1px 2px rgba(0, 0, 0, 0.05)
- Max width: 70% of container

Timestamp below bubble:
- Font size: 12px
- Color: Gray (#717182) for incoming, white 70% opacity for outgoing
```

---

## 🔘 Промпт для кнопок

```
Create primary action buttons with these specifications:

Style: Modern, gradient-based
Background: Linear gradient 135deg from #A855F7 to #9333EA
Text color: White (#FFFFFF)
Font: System UI, 16px, weight 500 (medium)
Padding: 8px 16px (vertical × horizontal)
Border radius: 10px
Shadow: 0 2px 4px rgba(168, 85, 247, 0.2)
Hover state: Slightly darker, shadow increases to 0 4px 8px
Active state: Scale 0.98
Disabled state: 50% opacity

Design variations:
1. Primary: Gradient background (described above)
2. Secondary: Light gray background (#F3F3F5), dark text
3. Ghost: Transparent, hover shows light purple tint
```

---

## 👤 Промпт для аватаров

```
Design circular user avatars with gradient fallbacks:

Shape: Perfect circle (border-radius: 50%)
Sizes: 32px, 40px, 48px, 64px, 80px
Border: 2px solid rgba(255, 255, 255, 0.9)
Shadow: 0 2px 4px rgba(0, 0, 0, 0.1)

Fallback (when no image):
- Background: Diagonal gradient from #3B82F6 to #9333EA (135deg)
- Text: User initials (first letter of name)
- Text color: White (#FFFFFF)
- Font weight: 600 (semi-bold)
- Text transform: Uppercase
- Center aligned

Online indicator:
- Size: 12×12px circle
- Color: Green (#10B981)
- Position: Bottom-right corner of avatar
- Border: 2px solid white
- Optional: Pulsing animation
```

---

## 📱 Промпт для всего приложения (комплексный)

```
Design a comprehensive Telegram-like chat application UI with these specifications:

## Color Palette
Primary: Purple gradient (#A855F7 → #9333EA)
Background: White (#FFFFFF)
Secondary background: Light gray (#F3F3F5, #F9FAFB)
Text primary: Dark (#030213)
Text secondary: Gray (#717182)
Borders: rgba(0, 0, 0, 0.1)
Accents: Blue (#60A5FA) and Purple (#A855F7)

## Typography
Font family: System UI stack
Base size: 16px
Weights: 400 (normal), 500 (medium), 600 (semi-bold)
Line height: 1.5

## Layout
Desktop (>768px):
- Two column: Contacts sidebar (320px) + Chat area (flex)
- Contacts list on left with search bar
- Active chat on right with header, messages, and composer

Mobile (<768px):
- Single screen navigation
- Full-width contact list
- Full-width chat screen
- Bottom navigation

## Components

### Login Page
- Centered logo with purple-blue glow effect
- Title "Welcome to TG.GO"
- Phone number input field (light gray background)
- Gradient "Sign in" button
- Clean, spacious, minimalist

### Contact List
- Account info header with large avatar (64px)
- "CONTACTS" section label (uppercase, small, gray)
- Contact rows: avatar (48px) + name + last message + timestamp
- Unread count badge (purple gradient, circular)
- Hover: Light gray background

### Chat Screen
- Header: Back button + avatar + name/status + action icons
- Messages area: White background, date dividers
- Message bubbles: Asymmetric corners, gradients for outgoing
- Composer: Rounded input (24px radius) + circular send button
- Typing indicator: Three bouncing dots in gray bubble

### Cards
- "Add to contacts" card: Light background, gradient icon, CTA button
- PWA install card: Gradient background tint, download icon
- Premium modal: Centered, white, rounded corners, feature list

## Visual Effects
- Shadows: Subtle, mostly 0-4px blur
- Hover: Slight background change, no harsh transitions
- Animations: Smooth 0.2s ease transitions
- Gradients: Always 135deg diagonal
- Border radius: 10-20px for modern look
- Spacing: Generous padding (16-24px)

## Style Keywords
Minimalist, modern, clean, spacious, friendly, professional, 
Telegram-inspired, purple theme, gradient accents, flat design, 
subtle shadows, rounded corners, system fonts
```

---

## 🎨 Промпт для цветовой палитры

```
Generate a color palette for a modern chat application:

Primary Colors:
- Purple 500: #A855F7
- Purple 600: #9333EA
- Blue 400: #60A5FA
- Blue 500: #3B82F6

Neutral Colors:
- White: #FFFFFF
- Light Gray 1: #F9FAFB
- Light Gray 2: #F3F3F5
- Medium Gray: #ECECF0
- Dark Gray: #717182
- Almost Black: #030213

Semantic Colors:
- Success: #10B981 (Green)
- Error: #D4183D (Red)
- Warning: #F59E0B (Amber)
- Info: #3B82F6 (Blue)

Usage:
- Primary actions: Purple gradient
- Backgrounds: White and light grays
- Text: Dark gray on light, white on dark
- Borders: Very light gray (rgba(0,0,0,0.1))
- Outgoing messages: Purple gradient
- Incoming messages: Light gray
```

---

## 📐 Промпт для spacing и layout

```
Define spacing system for a chat application:

Base unit: 4px (0.25rem)

Spacing scale:
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px
- 3xl: 64px

Apply spacing:
- Component padding: 16px (md)
- Card padding: 16-24px
- Section gaps: 24px (lg)
- List item padding: 16px vertical, 24px horizontal
- Button padding: 8px vertical, 16px horizontal
- Message bubble padding: 12px vertical, 16px horizontal

Border radius scale:
- Small: 6px
- Medium: 10px (buttons, inputs)
- Large: 12px (cards)
- XLarge: 20px (message bubbles)
- Round: 24px+ (composer input)
- Circle: 50% (avatars)
```

---

## ✨ Промпт для анимаций и эффектов

```
Define animations and visual effects for modern chat UI:

Transitions:
- Fast (interactions): 0.15s ease
- Standard (hover, focus): 0.2s ease
- Slow (modals, transitions): 0.3s ease

Hover Effects:
- Buttons: Slight scale (1.02x), shadow increase
- List items: Background lightens to #F9FAFB
- Icons: Opacity increases or scale grows

Shadows:
- Small (cards): 0 1px 3px rgba(0,0,0,0.1)
- Medium (hover): 0 4px 6px rgba(0,0,0,0.1)
- Large (modals): 0 10px 25px rgba(0,0,0,0.15)
- Colored (purple): 0 4px 6px rgba(168,85,247,0.3)

Special Effects:
- Logo glow: 32px blur, purple-blue gradient, 30% opacity
- Backdrop blur: 8px blur on modal backgrounds
- Typing dots: Bouncing animation, 1.4s, staggered delays
- Skeleton loader: Shimmer gradient animation, 1.5s loop

Active States:
- Buttons: Scale down to 0.98
- Toggles: Smooth sliding animation
- Modals: Fade in with scale up from 0.95
```

---

## 🖼️ Промпт для иконок

```
Design icon system for messaging app:

Style: Outlined (stroke-based), not filled
Stroke width: 2px
Size: 20px × 20px (standard), 24px (large), 16px (small)
Color: Inherits from parent (usually #030213 or #717182)

Required icons:
- Send: Paper airplane or arrow right
- Attach: Paperclip
- Back: Chevron left
- More: Three dots (vertical)
- Search: Magnifying glass
- User: Person outline
- UserPlus: Person with plus sign
- Check: Single checkmark (sent)
- CheckCheck: Double checkmark (read)
- Phone: Phone handset
- Settings: Gear
- Camera: Camera
- Image: Picture frame
- Download: Arrow pointing down
- Close: X mark
- Edit: Pencil
- Delete: Trash bin

Icon library suggestion: Lucide React or Heroicons
Style reference: Outline style, modern, minimal, consistent stroke
```

---

## 💡 Полный промпт для разработчика

```
I need you to recreate the TG.GO chat application UI based on this specification:

## Overview
A Telegram-inspired messaging application with a purple color scheme.
Style: Modern, minimalist, clean, professional.

## Technology Stack
- React + TypeScript
- Tailwind CSS v4
- Radix UI components
- Lucide React icons

## Design System

### Colors
Primary gradient: from-purple-500 (#A855F7) to-purple-600 (#9333EA)
Background: white (#FFFFFF)
Secondary bg: #F3F3F5, #F9FAFB
Text: #030213 (primary), #717182 (secondary)
Border: rgba(0,0,0,0.1)

### Typography
Font: System UI stack (-apple-system, BlinkMacSystemFont, Segoe UI, etc.)
Base: 16px, line-height 1.5
Weights: 400 (normal), 500 (medium), 600 (semi-bold)

### Spacing
Base: 16px grid
Padding: 16-24px for components
Border radius: 10-20px
Shadows: Subtle, purple-tinted on primary elements

### Components to Create

1. **LoginPage**
   - Centered logo with glow
   - Phone input + gradient button
   
2. **ContactList**
   - Account header (avatar 64px, name, phone, nickname)
   - Contact rows (avatar 48px, name, preview, timestamp, badge)
   
3. **ChatScreen**
   - Header (back, avatar, name, status, actions)
   - Messages area (bubbles with asymmetric corners)
   - Composer (rounded input + circular send button)
   
4. **MessageBubble**
   - Outgoing: Purple gradient, white text, sharp bottom-right
   - Incoming: Light gray bg, dark text, sharp bottom-left
   
5. **Avatar**
   - Circular, gradient fallback, sizes 32-80px
   
6. **Cards**
   - Add to contacts, PWA install, Premium modal

### Key Visual Details
- Message bubbles: 20px radius with one 4px corner
- Buttons: Gradient background, 0.2s transitions
- Inputs: Light gray bg, purple focus border
- Shadows: 0 2px 4px rgba(168,85,247,0.2) for purple elements
- Hover: Subtle background changes, scale transforms
- Animations: Smooth, 0.2s ease
- Logo: Blue-to-purple gradient paper plane with glow

Use the Tailwind utility classes for all styling.
Follow the spacing and color system strictly.
Ensure responsive design (mobile: stacked, desktop: sidebar).
```

---

## 🎯 Чек-лист для проверки воссоздания

После генерации проверьте:

- [ ] Цвета совпадают (особенно градиент #A855F7 → #9333EA)
- [ ] Типографика использует system fonts, 16px base
- [ ] Spacing соответствует 16px grid
- [ ] Border radius 10-20px для скруглений
- [ ] Тени легкие и фиолетовые для primary элементов
- [ ] Message bubbles имеют асимметричные углы
- [ ] Аватары круглые с градиентным fallback
- [ ] Кнопки имеют фиолетовый градиент
- [ ] Hover эффекты плавные (0.2s)
- [ ] Логотип имеет синий-фиолетовый градиент и glow
- [ ] Responsive layout работает
- [ ] Анимации smooth и ненавязчивые

---

## 📚 Дополнительные ресурсы для AI

При передаче нейросети также предоставьте:
- `design-tokens.json` - Все токены дизайна
- `DESIGN_SYSTEM.md` - Полное описание системы
- `COMPONENTS_VISUAL.md` - Описание каждого компонента
- `LOGO_DESCRIPTION.md` - Детали логотипа
- Скриншоты (если есть)
- Стили из `globals.css`

Это обеспечит максимально точное воссоздание дизайна!
