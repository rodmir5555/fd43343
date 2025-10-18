#!/bin/bash

# Скрипт для экспорта проекта в локальную папку
# Использование: ./export-script.sh /path/to/destination

DEST_DIR=$1

if [ -z "$DEST_DIR" ]; then
  echo "❌ Укажите путь для экспорта"
  echo "Использование: ./export-script.sh /path/to/destination"
  exit 1
fi

echo "🚀 Начинаем экспорт проекта в $DEST_DIR"

# Создание структуры папок
echo "📁 Создание структуры папок..."
mkdir -p "$DEST_DIR/src/components/ui"
mkdir -p "$DEST_DIR/src/components/figma"
mkdir -p "$DEST_DIR/src/types"
mkdir -p "$DEST_DIR/src/utils"
mkdir -p "$DEST_DIR/src/styles"
mkdir -p "$DEST_DIR/public"

# Копирование конфигурационных файлов
echo "⚙️  Копирование конфигурации..."
cp package.json "$DEST_DIR/"
cp vite.config.ts "$DEST_DIR/"
cp tsconfig.json "$DEST_DIR/"
cp tsconfig.app.json "$DEST_DIR/"
cp tsconfig.node.json "$DEST_DIR/"
cp index.html "$DEST_DIR/"
cp .gitignore "$DEST_DIR/"

# Копирование основных файлов
echo "📄 Копирование основных файлов..."
cp App.tsx "$DEST_DIR/src/"
cp main.tsx "$DEST_DIR/src/"

# Копирование стилей
echo "🎨 Копирование стилей..."
cp styles/globals.css "$DEST_DIR/src/styles/"

# Копирование компонентов
echo "🧩 Копирование компонентов..."
cp components/*.tsx "$DEST_DIR/src/components/" 2>/dev/null || true

# Копирование UI компонентов
echo "🎨 Копирование UI компонентов..."
cp components/ui/*.tsx "$DEST_DIR/src/components/ui/" 2>/dev/null || true
cp components/ui/*.ts "$DEST_DIR/src/components/ui/" 2>/dev/null || true

# Копирование Figma компонентов
echo "🖼️  Копирование Figma компонентов..."
cp components/figma/*.tsx "$DEST_DIR/src/components/figma/" 2>/dev/null || true

# Копирование типов
echo "📝 Копирование типов..."
cp types/*.ts "$DEST_DIR/src/types/" 2>/dev/null || true

# Копирование утилит
echo "🛠️  Копирование утилит..."
cp utils/*.ts "$DEST_DIR/src/utils/" 2>/dev/null || true

# Копирование документации
echo "📚 Копирование документации..."
cp README.md "$DEST_DIR/" 2>/dev/null || true
cp EXPORT_GUIDE.md "$DEST_DIR/" 2>/dev/null || true
cp LOGO_EXPORT_INSTRUCTIONS.md "$DEST_DIR/" 2>/dev/null || true

echo ""
echo "✅ Экспорт завершен!"
echo ""
echo "📋 Следующие шаги:"
echo "1. cd $DEST_DIR"
echo "2. Экспортируйте логотип (см. LOGO_EXPORT_INSTRUCTIONS.md)"
echo "3. npm install"
echo "4. npm run dev"
echo ""
echo "📖 Полная инструкция в файле EXPORT_GUIDE.md"
