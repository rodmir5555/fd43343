@echo off
REM Скрипт для экспорта проекта в локальную папку (Windows)
REM Использование: export-script.bat C:\path\to\destination

SET DEST_DIR=%1

IF "%DEST_DIR%"=="" (
  echo ❌ Укажите путь для экспорта
  echo Использование: export-script.bat C:\path\to\destination
  exit /b 1
)

echo 🚀 Начинаем экспорт проекта в %DEST_DIR%

REM Создание структуры папок
echo 📁 Создание структуры папок...
mkdir "%DEST_DIR%\src\components\ui" 2>nul
mkdir "%DEST_DIR%\src\components\figma" 2>nul
mkdir "%DEST_DIR%\src\types" 2>nul
mkdir "%DEST_DIR%\src\utils" 2>nul
mkdir "%DEST_DIR%\src\styles" 2>nul
mkdir "%DEST_DIR%\public" 2>nul

REM Копирование конфигурационных файлов
echo ⚙️  Копирование конфигурации...
copy package.json "%DEST_DIR%\" >nul
copy vite.config.ts "%DEST_DIR%\" >nul
copy tsconfig.json "%DEST_DIR%\" >nul
copy tsconfig.app.json "%DEST_DIR%\" >nul
copy tsconfig.node.json "%DEST_DIR%\" >nul
copy index.html "%DEST_DIR%\" >nul
copy .gitignore "%DEST_DIR%\" >nul

REM Копирование основных файлов
echo 📄 Копирование основных файлов...
copy App.tsx "%DEST_DIR%\src\" >nul
copy main.tsx "%DEST_DIR%\src\" >nul

REM Копирование стилей
echo 🎨 Копирование стилей...
copy styles\globals.css "%DEST_DIR%\src\styles\" >nul

REM Копирование компонентов
echo 🧩 Копирование компонентов...
copy components\*.tsx "%DEST_DIR%\src\components\" >nul 2>nul

REM Копирование UI компонентов
echo 🎨 Копирование UI компонентов...
copy components\ui\*.tsx "%DEST_DIR%\src\components\ui\" >nul 2>nul
copy components\ui\*.ts "%DEST_DIR%\src\components\ui\" >nul 2>nul

REM Копирование Figma компонентов
echo 🖼️  Копирование Figma компонентов...
copy components\figma\*.tsx "%DEST_DIR%\src\components\figma\" >nul 2>nul

REM Копирование типов
echo 📝 Копирование типов...
copy types\*.ts "%DEST_DIR%\src\types\" >nul 2>nul

REM Копирование утилит
echo 🛠️  Копирование утилит...
copy utils\*.ts "%DEST_DIR%\src\utils\" >nul 2>nul

REM Копирование документации
echo 📚 Копирование документации...
copy README.md "%DEST_DIR%\" >nul 2>nul
copy EXPORT_GUIDE.md "%DEST_DIR%\" >nul 2>nul
copy LOGO_EXPORT_INSTRUCTIONS.md "%DEST_DIR%\" >nul 2>nul

echo.
echo ✅ Экспорт завершен!
echo.
echo 📋 Следующие шаги:
echo 1. cd %DEST_DIR%
echo 2. Экспортируйте логотип (см. LOGO_EXPORT_INSTRUCTIONS.md)
echo 3. npm install
echo 4. npm run dev
echo.
echo 📖 Полная инструкция в файле EXPORT_GUIDE.md
