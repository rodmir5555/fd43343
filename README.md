# TG.GO - Telegram-like Chat Application

A full-featured chat application with guest access, auto-reply engine, and PWA support.

---

## 🚀 ЭКСПОРТ ПРОЕКТА

```
╔════════════════════════════════════════════════════════╗
║                                                        ║
║       📦 ГОТОВ К ЭКСПОРТУ                              ║
║                                                        ║
║       ✅ 81 файл кода                                   ║
║       ✅ 58 компонентов                                 ║
║       ✅ ~8,500 строк кода                              ║
║       ✅ Полная дизайн-система                          ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
```

---

## 💻 Экспорт кода

### 👉 **[НАЧНИТЕ ЗДЕСЬ → START_HERE.md](START_HERE.md)** 👈

### 👉 **[НА РУССКОМ → ЭКСПОРТ_ПРОЕКТА.md](ЭКСПОРТ_ПРОЕКТА.md)** 👈

Это ваши главные гайды по экспорту всего проекта для локальной разработки.

**Быстрый экспорт (1 команда):**

```bash
# Linux/Mac
./export-script.sh ~/projects/telegram-chat

# Windows
export-script.bat C:\projects\telegram-chat
```

**📚 Вся документация:**
- 🎯 [START_HERE.md](START_HERE.md) - **Главный гайд (начните здесь!)**
- 🇷🇺 [ЭКСПОРТ_ПРОЕКТА.md](ЭКСПОРТ_ПРОЕКТА.md) - Краткая инструкция на русском
- ⚡ [QUICK_START.md](QUICK_START.md) - Быстрый старт
- 📖 [EXPORT_GUIDE.md](EXPORT_GUIDE.md) - Подробные инструкции
- 🖼️ [LOGO_EXPORT_INSTRUCTIONS.md](LOGO_EXPORT_INSTRUCTIONS.md) - Экспорт логотипа
- ✅ [CHECKLIST.md](CHECKLIST.md) - Пошаговый чек-лист
- 📂 [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Структура файлов
- 📦 [DEPENDENCIES.md](DEPENDENCIES.md) - Все зависимости
- 📚 [EXPORT_INDEX.md](EXPORT_INDEX.md) - Навигация

---

## 🎨 Экспорт дизайна

### 👉 **[ДИЗАЙН-СИСТЕМА → DESIGN_EXPORT_GUIDE.md](DESIGN_EXPORT_GUIDE.md)** 👈

**Папка с ресурсами:** `/design-assets/`

Полный пакет визуальных ресурсов для передачи нейросетям:

**📦 Что включено:**
- 🎨 **DESIGN_SYSTEM.md** - Полная дизайн-система (цвета, шрифты, эффекты)
- 🖼️ **LOGO_DESCRIPTION.md** - Детальное описание логотипа для генерации
- 🧩 **COMPONENTS_VISUAL.md** - Визуальное описание всех компонентов
- 🤖 **AI_PROMPTS.md** - Готовые промпты для Midjourney/ChatGPT/Claude
- 📦 **design-tokens.json** - Токены дизайна (colors, spacing, shadows)
- 📝 **CSS_EXTRACT.md** - Извлеченные CSS стили из проекта
- 📄 **README.md** - Навигация по всем ресурсам

**🚀 Быстрый старт:**
```bash
# 1. Откройте папку
cd design-assets

# 2. Прочитайте README.md для навигации
# 3. Используйте AI_PROMPTS.md для генерации через нейросети
# 4. Или импортируйте design-tokens.json в Figma
```

**💡 Использование:**
- Генерация логотипа через Midjourney/DALL-E
- Воссоздание UI через ChatGPT/Claude
- Импорт токенов в Figma/инструменты
- Референс для ручного воссоздания

---

## Features

### Authentication
- **Phone Login**: Our accounts can sign in using phone number (no password)
- **Guest Access**: Guests can access chats via invite links like `/mia9023`
- **Cookie-based Auth**: Persistent sessions using localStorage

### Chat Features
- Text messaging with real-time updates
- Media support (photos, videos, documents)
- Media gallery with modal viewer
- Collage layout for multiple media
- Typing indicators
- Read receipts with privacy rules
- Message delivery status

### Guest Features
- Name prompt on first message
- One chat limit (guests can only chat with first account they contact)
- No registration required

### Our Account Features
- Contact list with notes
- Editable personal info (name, phone, avatar)
- Notes per contact (auto-save + manual save)
- Copy new incoming messages (double-click peer avatar)
- Chat deletion (immediate, no confirmation)
- Privacy controls (always show "last seen recently", delayed read receipts)

### Auto-Reply Engine
- Spintax support: `{Hi|Hello|Hey}` randomly selects one option
- Macros: `{name}` replaces with account name
- Commands:
  - `$sleep.X` - pause X seconds
  - `$startTyping` / `$stopTyping` - show/hide typing indicator
  - `$waitReply` - wait for user response
  - `$image <caption>` - send avatar with caption
  - `$pwa` - show PWA install card (terminates script on success)
  - `$push` - request push notification permission

### Premium Features (Stub)
- "Create chat link" button shows premium-only popup
- "Get premium" button shows error message

## Testing

### Login as Our Account
1. Use phone number: `9998889991111` (Dosiya)
2. Click "Sign in"
3. You'll see the contact list with personal info at top

### Guest Access via Invite
1. Navigate to `/dosiya888` (or change URL to `/dosiya888`)
2. Chat opens immediately
3. On first message send, you'll be prompted for your name
4. Auto-reply engine will start responding

### Test Features

**Personal Info (Our Account)**
- Click avatar to upload new photo
- Click edit icon to modify name/phone

**Notes**
- Type in notes field under chat header
- Auto-saves after 1 second pause
- Click save icon for immediate save

**Media**
- Click paperclip to attach files
- Click any media to open gallery
- Use arrows to navigate between media

**Copy Incoming Messages (Our Account)**
- Double-click peer's avatar next to their message
- Copies all new messages (after your last outgoing)
- Shows success toast with count

**Delete Chat (Our Account)**
- Click three-dot menu in chat header
- Click "Delete chat"
- Chat is immediately removed

**Premium Modal**
- Click "Create chat link" at bottom of contact list
- See premium-only popup
- Click "Get premium" to see error

### Auto-Reply Example (English)
When a guest visits `/dosiya888`, the system will:
1. Wait 1 second
2. Show typing for 3 seconds
3. Send random greeting: "Hi", "Hello", or "Hey, how are you?"
4. Wait for user reply
5. Show typing for 2 seconds
6. Send avatar image with caption "me :3"
7. Show typing for 2 seconds
8. Show PWA install card
9. Request push permission

## Server Accounts

Defined in `/utils/mockData.ts`:

```
nickname:phone:lang:name
dosiya888:9998889991111:ENG:Dosiya
```

## Test Cases

1. ✅ Guest via /dosiya888 lands in chat
2. ✅ First message prompts for name
3. ✅ Multiple photos create collage
4. ✅ Media gallery with navigation
5. ✅ Back button returns to contacts
6. ✅ Avatar upload and compression
7. ✅ Phone login validation
8. ✅ Notes auto-save and manual save
9. ✅ Privacy: "last seen recently" status
10. ✅ Premium popup and error
11. ✅ PWA card display
12. ✅ Push subscription stub
13. ✅ Chat deletion
14. ✅ Guest one-chat limit
15. ✅ Copy new incoming messages

## Technical Details

### State Management
- React hooks for local state
- localStorage for persistence
- Mock backend simulation

### Responsive Design
- Desktop: Contact list + chat side-by-side
- Mobile: Separate screens with back navigation
- Breakpoint: 768px

### Components
- `LoginPage` - Phone number authentication
- `ContactList` - List of chats with personal info
- `ChatScreen` - Main chat interface
- `MessageBubble` - Individual message rendering
- `MediaGallery` - Full-screen media viewer
- `Composer` - Message input with file upload
- `NotesField` - Editable notes with auto-save
- `PWACard` - PWA installation prompt
- `PremiumModal` - Premium feature stub
- `GuestNamePrompt` - Guest name collection

### Auto-Reply Scripts
Located in `/utils/autoReply.ts`
- Language-based selection
- Parsed into executable steps
- Runs only once per guest

## Browser Support

- Modern browsers with ES6+ support
- Clipboard API (HTTPS or localhost required for copy feature)
- Service Worker API for PWA detection
