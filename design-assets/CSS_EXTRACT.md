# 📝 Извлеченные CSS стили из проекта

> Реальные стили из `/styles/globals.css` для референса

---

## 🎨 CSS Custom Properties (переменные)

### Light Mode (по умолчанию)

```css
:root {
  /* Размер шрифта */
  --font-size: 16px;
  
  /* Цвета фона */
  --background: #ffffff;
  --card: #ffffff;
  --popover: oklch(1 0 0);
  
  /* Цвета текста */
  --foreground: oklch(0.145 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover-foreground: oklch(0.145 0 0);
  
  /* Primary colors */
  --primary: #030213;
  --primary-foreground: oklch(1 0 0);
  
  /* Secondary colors */
  --secondary: oklch(0.95 0.0058 264.53);
  --secondary-foreground: #030213;
  
  /* Muted colors */
  --muted: #ececf0;
  --muted-foreground: #717182;
  
  /* Accent colors */
  --accent: #e9ebef;
  --accent-foreground: #030213;
  
  /* Destructive colors */
  --destructive: #d4183d;
  --destructive-foreground: #ffffff;
  
  /* Borders and inputs */
  --border: rgba(0, 0, 0, 0.1);
  --input: transparent;
  --input-background: #f3f3f5;
  --switch-background: #cbced4;
  
  /* Font weights */
  --font-weight-medium: 500;
  --font-weight-normal: 400;
  
  /* Ring (focus outline) */
  --ring: oklch(0.708 0 0);
  
  /* Chart colors */
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  
  /* Border radius */
  --radius: 0.625rem; /* 10px */
  
  /* Sidebar colors */
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: #030213;
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}
```

### Dark Mode

```css
.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.145 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.145 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.985 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.396 0.141 25.723);
  --destructive-foreground: oklch(0.637 0.237 25.331);
  --border: oklch(0.269 0 0);
  --input: oklch(0.269 0 0);
  --ring: oklch(0.439 0 0);
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(0.269 0 0);
  --sidebar-ring: oklch(0.439 0 0);
}
```

---

## 🎨 Tailwind Theme Extensions

```css
@theme inline {
  /* Colors */
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-input-background: var(--input-background);
  --color-switch-background: var(--switch-background);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  
  /* Border Radius */
  --radius-sm: calc(var(--radius) - 4px);    /* 6px */
  --radius-md: calc(var(--radius) - 2px);    /* 8px */
  --radius-lg: var(--radius);                /* 10px */
  --radius-xl: calc(var(--radius) + 4px);    /* 14px */
  
  /* Sidebar */
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}
```

---

## 📝 Base Styles

### Global Reset

```css
@layer base {
  * {
    @apply border-border outline-ring/50;
  }

  body {
    @apply bg-background text-foreground;
  }
}
```

### Typography Styles

```css
@layer base {
  :where(:not(:has([class*=" text-"]), :not(:has([class^="text-\"])))) {
    h1 {
      font-size: var(--text-2xl);        /* 1.5rem / 24px */
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    h2 {
      font-size: var(--text-xl);         /* 1.25rem / 20px */
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    h3 {
      font-size: var(--text-lg);         /* 1.125rem / 18px */
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    h4 {
      font-size: var(--text-base);       /* 1rem / 16px */
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    p {
      font-size: var(--text-base);       /* 1rem / 16px */
      font-weight: var(--font-weight-normal);
      line-height: 1.5;
    }

    label {
      font-size: var(--text-base);       /* 1rem / 16px */
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    button {
      font-size: var(--text-base);       /* 1rem / 16px */
      font-weight: var(--font-weight-medium);
      line-height: 1.5;
    }

    input {
      font-size: var(--text-base);       /* 1rem / 16px */
      font-weight: var(--font-weight-normal);
      line-height: 1.5;
    }
  }
}
```

### HTML Base Size

```css
html {
  font-size: var(--font-size);  /* 16px */
}
```

---

## 🎨 Конвертация OKLCH в HEX/RGB

Для удобства использования, вот конвертация OKLCH цветов:

### Primary Colors
```
oklch(0.145 0 0)   → #030213 (почти черный)
oklch(1 0 0)       → #FFFFFF (белый)
oklch(0.985 0 0)   → #FAFAFA (почти белый)
oklch(0.708 0 0)   → #B5B5B5 (серый)
oklch(0.205 0 0)   → #353535 (темно-серый)
```

### Secondary
```
oklch(0.95 0.0058 264.53)  → #F3F3F5 (светло-серый с фиолетовым оттенком)
oklch(0.269 0 0)           → #454545 (темно-серый)
```

### Charts
```
oklch(0.646 0.222 41.116)  → #FF8C42 (оранжевый)
oklch(0.6 0.118 184.704)   → #42A5F5 (синий)
oklch(0.398 0.07 227.392)  → #5E5C8C (фиолетово-серый)
oklch(0.828 0.189 84.429)  → #FDD835 (желтый)
oklch(0.769 0.188 70.08)   → #FFA726 (оранж)
```

---

## 💡 Практическое применение

### Использование в CSS:

```css
/* Background */
.my-component {
  background-color: var(--background);
  color: var(--foreground);
}

/* Primary button */
.button-primary {
  background: linear-gradient(135deg, #A855F7, #9333EA);
  color: var(--primary-foreground);
  border-radius: var(--radius);
  box-shadow: 0 2px 4px rgba(168, 85, 247, 0.2);
}

/* Input field */
.input-field {
  background-color: var(--input-background);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 0.75rem 1rem;
}

.input-field:focus {
  border-color: #A855F7;
  outline: 2px solid rgba(168, 85, 247, 0.2);
}

/* Message bubble outgoing */
.message-outgoing {
  background: linear-gradient(135deg, #A855F7, #9333EA);
  color: white;
  border-radius: 1.25rem 1.25rem 0.25rem 1.25rem;
  padding: 0.75rem 1rem;
  max-width: 70%;
}

/* Message bubble incoming */
.message-incoming {
  background-color: var(--muted);
  color: var(--foreground);
  border-radius: 1.25rem 1.25rem 1.25rem 0.25rem;
  padding: 0.75rem 1rem;
  max-width: 70%;
}
```

### Использование в Tailwind:

```html
<!-- Background -->
<div class="bg-background text-foreground">

<!-- Primary button -->
<button class="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-md px-4 py-2">

<!-- Input field -->
<input class="bg-input-background border border-border rounded-md px-4 py-3 focus:border-purple-500">

<!-- Card -->
<div class="bg-card border border-border rounded-lg p-4 shadow-sm">

<!-- Secondary text -->
<p class="text-muted-foreground text-sm">

<!-- Destructive button -->
<button class="bg-destructive text-destructive-foreground rounded-md px-4 py-2">
```

---

## 🎨 Градиенты в коде

### Primary Purple Gradient
```css
/* CSS */
background: linear-gradient(135deg, #A855F7 0%, #9333EA 100%);

/* Tailwind */
class="bg-gradient-to-br from-purple-500 to-purple-600"
```

### Logo Glow Gradient
```css
/* CSS */
background: linear-gradient(135deg, #60A5FA 0%, #A855F7 100%);
filter: blur(32px);
opacity: 0.3;

/* Tailwind */
class="bg-gradient-to-br from-blue-400 to-purple-500 blur-2xl opacity-30"
```

### Avatar Fallback Gradient
```css
/* CSS */
background: linear-gradient(135deg, #3B82F6 0%, #9333EA 100%);

/* Tailwind */
class="bg-gradient-to-br from-blue-500 to-purple-600"
```

---

## 📊 Font Size Scale

```css
/* Tailwind text sizes (по умолчанию) */
text-xs    : 0.75rem   (12px)
text-sm    : 0.875rem  (14px)
text-base  : 1rem      (16px)  ← Base size
text-lg    : 1.125rem  (18px)
text-xl    : 1.25rem   (20px)
text-2xl   : 1.5rem    (24px)
text-3xl   : 1.875rem  (30px)
text-4xl   : 2.25rem   (36px)
```

---

## 📐 Spacing Scale

```css
/* Tailwind spacing (по умолчанию) */
0   : 0px
1   : 0.25rem  (4px)
2   : 0.5rem   (8px)
3   : 0.75rem  (12px)
4   : 1rem     (16px)   ← Base unit
5   : 1.25rem  (20px)
6   : 1.5rem   (24px)
8   : 2rem     (32px)
10  : 2.5rem   (40px)
12  : 3rem     (48px)
16  : 4rem     (64px)
20  : 5rem     (80px)
24  : 6rem     (96px)
```

---

## 🎯 Border Radius Scale

```css
/* Custom radius от проекта */
--radius: 0.625rem (10px) - base

/* Computed values */
radius-sm : 0.375rem (6px)   - base minus 4px
radius-md : 0.625rem (10px)  - base
radius-lg : 0.75rem  (12px)  - base plus 2px
radius-xl : 1rem     (16px)  - base plus 6px

/* Standard Tailwind */
rounded-none   : 0
rounded-sm     : 0.125rem (2px)
rounded        : 0.25rem  (4px)
rounded-md     : 0.375rem (6px)
rounded-lg     : 0.5rem   (8px)
rounded-xl     : 0.75rem  (12px)
rounded-2xl    : 1rem     (16px)
rounded-3xl    : 1.5rem   (24px)
rounded-full   : 9999px
```

---

## ✨ Shadows (Box Shadow)

```css
/* Tailwind shadows */
shadow-sm   : 0 1px 2px rgba(0, 0, 0, 0.05)
shadow      : 0 1px 3px rgba(0, 0, 0, 0.1)
shadow-md   : 0 4px 6px rgba(0, 0, 0, 0.1)
shadow-lg   : 0 10px 15px rgba(0, 0, 0, 0.1)
shadow-xl   : 0 20px 25px rgba(0, 0, 0, 0.1)
shadow-2xl  : 0 25px 50px rgba(0, 0, 0, 0.25)

/* Custom purple shadows (inline) */
Purple shadow: 0 4px 6px rgba(168, 85, 247, 0.3)
Purple lg:     0 8px 16px rgba(168, 85, 247, 0.4)
```

---

## 🔄 Transitions

```css
/* Tailwind transitions */
transition          : all 0.15s cubic-bezier(0.4, 0, 0.2, 1)
transition-colors   : color, background-color, border-color 0.15s
transition-opacity  : opacity 0.15s
transition-transform: transform 0.15s
transition-all      : all 0.15s

/* Durations */
duration-150 : 150ms
duration-200 : 200ms
duration-300 : 300ms

/* Timing functions */
ease-linear  : linear
ease-in      : cubic-bezier(0.4, 0, 1, 1)
ease-out     : cubic-bezier(0, 0, 0.2, 1)
ease-in-out  : cubic-bezier(0.4, 0, 0.2, 1)
```

---

## 📦 Резюме для разработчиков

### Основные переменные для использования:

```css
/* Цвета */
var(--background)           /* #FFFFFF */
var(--foreground)           /* #030213 */
var(--primary)              /* #030213 */
var(--primary-foreground)   /* #FFFFFF */
var(--muted)                /* #ECECF0 */
var(--muted-foreground)     /* #717182 */
var(--border)               /* rgba(0,0,0,0.1) */
var(--input-background)     /* #F3F3F5 */
var(--destructive)          /* #D4183D */

/* Размеры */
var(--font-size)            /* 16px */
var(--font-weight-normal)   /* 400 */
var(--font-weight-medium)   /* 500 */
var(--radius)               /* 0.625rem (10px) */
```

### Gradient для кнопок:

```css
background: linear-gradient(135deg, #A855F7, #9333EA);
```

### Message bubbles:

```css
/* Outgoing */
background: linear-gradient(135deg, #A855F7, #9333EA);
border-radius: 1.25rem 1.25rem 0.25rem 1.25rem;

/* Incoming */
background: #F3F3F5;
border-radius: 1.25rem 1.25rem 1.25rem 0.25rem;
```

---

**Эти стили взяты из реального проекта и готовы к использованию!** ✨
