# 🖼️ Инструкция по экспорту логотипа

## Текущий импорт

В файле `/components/Logo.tsx` логотип импортируется как:

```typescript
import logoImage from 'figma:asset/19bafaa48a4279ecb4a76422dad44cbaf71a19f2.png';
```

Это специальный Figma Make путь, который не будет работать в локальном проекте.

## Как экспортировать логотип

### Вариант 1: Скриншот из приложения
1. Откройте приложение в браузере
2. Перейдите на страницу входа (где отображается логотип)
3. Сделайте скриншот области с логотипом
4. Обрежьте изображение, чтобы остался только логотип
5. Сохраните как `logo.png`

### Вариант 2: Использовать оригинальное изображение
Если у вас есть оригинальный файл логотипа "tg.go" (синий бумажный самолетик):
1. Сохраните его как `logo.png`
2. Рекомендуемый размер: 512x512px или больше
3. Формат: PNG с прозрачным фоном

### Вариант 3: Скачать из браузера (DevTools)
1. Откройте приложение в Chrome/Firefox
2. Нажмите F12 (открыть DevTools)
3. Перейдите на вкладку "Network"
4. Обновите страницу (F5)
5. В фильтре выберите "Img"
6. Найдите изображение с именем содержащим "19bafaa48a4279ecb4a76422dad44cbaf71a19f2"
7. Кликните правой кнопкой → "Open in new tab"
8. Сохраните изображение как `logo.png`

## Установка в проект

1. Поместите файл `logo.png` в папку `public/` вашего локального проекта:
   ```
   telegram-chat/
   └── public/
       └── logo.png
   ```

2. Откройте файл `src/components/Logo.tsx`

3. Найдите строку:
   ```typescript
   import logoImage from 'figma:asset/19bafaa48a4279ecb4a76422dad44cbaf71a19f2.png';
   ```

4. Замените на:
   ```typescript
   const logoImage = '/logo.png';
   ```

5. Полный обновленный импорт в начале файла должен выглядеть так:
   ```typescript
   const logoImage = '/logo.png';

   interface LogoProps {
     size?: 'sm' | 'md' | 'lg';
     className?: string;
   }
   ```

## Проверка

После замены:
1. Запустите проект: `npm run dev`
2. Откройте `http://localhost:5173`
3. Логотип должен отображаться на странице входа

## Альтернатива: Временный логотип

Если у вас нет доступа к изображению, можете создать временный SVG логотип:

```typescript
// В файле src/components/Logo.tsx замените на:
export function Logo({ size = 'md', className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-20 h-20',
    md: 'w-28 h-28',
    lg: 'w-40 h-40',
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative group">
        <div className={`absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity ${sizeClasses[size]}`} />
        
        <div className={`relative ${sizeClasses[size]} transition-transform group-hover:scale-105 flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl text-white`}>
          <span className="text-4xl font-bold">TG</span>
        </div>
      </div>
    </div>
  );
}
```

Это создаст временный логотип с текстом "TG" до тех пор, пока вы не получите оригинальное изображение.
