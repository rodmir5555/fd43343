# ⚡ Quick Reference - Быстрая шпаргалка по дизайну

> Самая важная информация в одном месте

---

## 🎨 Цвета (копируй-вставляй)

### Primary Gradient
```css
background: linear-gradient(135deg, #A855F7, #9333EA);
```
```html
class="bg-gradient-to-br from-purple-500 to-purple-600"
```

### Background & Text
```css
background: #FFFFFF;
color: #030213;
```

### Secondary
```css
background: #F3F3F5;
color: #717182;
```

### Logo Glow
```css
background: linear-gradient(135deg, #60A5FA, #A855F7);
filter: blur(32px);
opacity: 0.3;
```

---

## 📝 Typography

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
font-size: 16px;
font-weight: 400; /* normal */
font-weight: 500; /* medium - для заголовков и кнопок */
line-height: 1.5;
```

---

## 💬 Message Bubbles

### Outgoing (справа)
```css
background: linear-gradient(135deg, #A855F7, #9333EA);
color: white;
border-radius: 20px 20px 4px 20px;
padding: 12px 16px;
max-width: 70%;
box-shadow: 0 2px 4px rgba(168, 85, 247, 0.2);
```

### Incoming (слева)
```css
background: #F3F3F5;
color: #030213;
border-radius: 20px 20px 20px 4px;
padding: 12px 16px;
max-width: 70%;
box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
```

---

## 🔘 Buttons

### Primary
```css
background: linear-gradient(135deg, #A855F7, #9333EA);
color: white;
padding: 8px 16px;
border-radius: 10px;
font-weight: 500;
box-shadow: 0 2px 4px rgba(168, 85, 247, 0.2);
transition: all 0.2s ease;
```

### Hover
```css
transform: translateY(-1px);
box-shadow: 0 4px 8px rgba(168, 85, 247, 0.3);
```

---

## 📐 Spacing

```
4px  - xs
8px  - sm
16px - md (base)
24px - lg
32px - xl
```

---

## 🔄 Border Radius

```
6px  - small
10px - medium (buttons, inputs)
12px - large (cards)
20px - xlarge (bubbles)
24px - composer input
50%  - avatars (круги)
```

---

## ✨ Shadows

### Light
```css
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
```

### Purple
```css
box-shadow: 0 4px 6px rgba(168, 85, 247, 0.3);
```

---

## 👤 Avatars

```css
width: 40px;
height: 40px;
border-radius: 50%;
border: 2px solid rgba(255, 255, 255, 0.9);

/* Fallback gradient */
background: linear-gradient(135deg, #3B82F6, #9333EA);
color: white;
font-weight: 600;
```

---

## 🎯 Input Fields

```css
background: #F3F3F5;
border: 1px solid transparent;
border-radius: 10px;
padding: 12px 16px;
font-size: 16px;
```

### Focus
```css
border: 2px solid #A855F7;
outline: 2px solid rgba(168, 85, 247, 0.2);
```

---

## ⚡ Transitions

```css
transition: all 0.2s ease;
```

---

## 🖼️ Logo (AI Prompt)

```
Flat design paper airplane icon, blue to purple gradient 
(#60A5FA → #A855F7), diagonal 135°, pointing up-right, 
minimalist, clean lines, transparent background, 1024x1024px
```

---

## 📦 HEX Codes (для копирования)

```
Purple 500: #A855F7
Purple 600: #9333EA
Blue 400:   #60A5FA
Blue 500:   #3B82F6
White:      #FFFFFF
Black:      #030213
Gray:       #717182
Light Gray: #F3F3F5
Red:        #D4183D
Green:      #10B981
```

---

## 🎨 Tailwind Classes (часто используемые)

```html
<!-- Gradient Button -->
<button class="bg-gradient-to-br from-purple-500 to-purple-600 text-white px-4 py-2 rounded-md font-medium shadow-sm hover:shadow-md transition-all">

<!-- Input -->
<input class="bg-gray-100 border border-transparent focus:border-purple-500 rounded-md px-4 py-3">

<!-- Card -->
<div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">

<!-- Avatar -->
<div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600">

<!-- Message Outgoing -->
<div class="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-[20px_20px_4px_20px] px-4 py-3 max-w-[70%]">

<!-- Message Incoming -->
<div class="bg-gray-100 text-gray-900 rounded-[20px_20px_20px_4px] px-4 py-3 max-w-[70%]">
```

---

## 🚀 Самое важное

### 3 главных цвета:
1. Purple gradient: `#A855F7 → #9333EA`
2. White: `#FFFFFF`
3. Gray: `#717182`

### 3 главных стиля:
1. Rounded corners: `10-20px`
2. Smooth transitions: `0.2s ease`
3. Purple shadows: `rgba(168, 85, 247, 0.3)`

### 3 главных компонента:
1. Gradient buttons
2. Asymmetric message bubbles
3. Circular avatars with gradient fallback

---

**Этого достаточно для быстрого старта!** ⚡

Для деталей см. другие файлы в папке `/design-assets/`
