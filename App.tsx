import { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { ContactList } from './components/ContactList';
import { ChatScreen } from './components/ChatScreen';
import { PremiumModal } from './components/PremiumModal';
import { GuestNamePrompt } from './components/GuestNamePrompt';
import { Toaster } from './components/ui/sonner';
import { toast } from "sonner";
import { AuthState, User, Chat, Message, AutoReplyStep } from './types';
import { SERVER_ACCOUNTS, MOCK_CHATS, MOCK_MESSAGES } from './utils/mockData';
import { parseAutoReplyScript, parseSpintax, replaceMacros, AUTO_REPLY_SCRIPTS } from './utils/autoReply';

type View = 'login' | 'contacts' | 'chat';

export default function App() {
  // Auth state
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    isGuest: false,
  });

  // UI state
  const [view, setView] = useState<View>('login');
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showGuestNamePrompt, setShowGuestNamePrompt] = useState(false);

  // Data state
  const [user, setUser] = useState<User | undefined>();
  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  // Auto-reply state
  const [autoReplyActive, setAutoReplyActive] = useState(false);
  const [autoReplySteps, setAutoReplySteps] = useState<AutoReplyStep[]>([]);
  const [autoReplyIndex, setAutoReplyIndex] = useState(0);
  const [waitingForReply, setWaitingForReply] = useState(false);

  // Check for invite link on mount
  useEffect(() => {
    const path = window.location.pathname;
    const nickname = path.substring(1); // Remove leading /
    
    if (nickname && nickname !== '') {
      handleGuestInvite(nickname);
    } else {
      // Check cookies for existing auth
      checkAuth();
    }
  }, []);

  const checkAuth = () => {
    // Simulate cookie check
    const savedAuth = localStorage.getItem('auth');
    if (savedAuth) {
      const authData = JSON.parse(savedAuth);
      setAuth(authData);
      setUser(authData.user);
      setChats(MOCK_CHATS);
      setView('contacts');
    } else {
      setView('login');
    }
  };

  const handleGuestInvite = (nickname: string) => {
    const account = SERVER_ACCOUNTS.find(
      acc => acc.nickname.toLowerCase() === nickname.toLowerCase()
    );

    if (!account) {
      toast.error('Invalid invite link');
      setView('login');
      return;
    }

    // Check if guest already has a chat
    const existingChatId = localStorage.getItem('firstChatId');
    
    if (existingChatId && existingChatId !== account.id) {
      // Guest can only have one chat
      const authData: AuthState = {
        isAuthenticated: true,
        isGuest: true,
        firstChatId: existingChatId,
      };
      setAuth(authData);
      
      // Show only the first chat
      const firstChat = MOCK_CHATS.find(c => c.id === existingChatId);
      setChats(firstChat ? [firstChat] : []);
      setView('contacts');
      return;
    }

    // Create new guest chat
    const guestName = localStorage.getItem('guestName') || '';
    const newChat: Chat = {
      id: `chat_${Date.now()}`,
      peerId: account.id,
      peerName: account.name || account.nickname,
      peerAvatar: account.avatar,
      lastSeen: 'online',
      note: '',
      hasPWA: false,
      hasPush: false,
    };

    const authData: AuthState = {
      isAuthenticated: true,
      isGuest: true,
      guestName: guestName || undefined,
      firstChatId: newChat.id,
    };

    setAuth(authData);
    setChats([newChat]);
    setCurrentChatId(newChat.id);
    setMessages([]);
    setView('chat');

    if (!guestName) {
      localStorage.setItem('firstChatId', newChat.id);
    }

    // Start auto-reply if this is a new chat
    if (account.lang && AUTO_REPLY_SCRIPTS[account.lang]) {
      startAutoReply(account);
    }
  };

  const handleLogin = (phone: string) => {
    const account = SERVER_ACCOUNTS.find(acc => acc.phone === phone);
    
    if (!account) {
      toast.error('No such number');
      return;
    }

    const authData: AuthState = {
      isAuthenticated: true,
      isGuest: false,
      user: account,
    };

    setAuth(authData);
    setUser(account);
    setChats(MOCK_CHATS);
    setView('contacts');

    // Save to localStorage
    localStorage.setItem('auth', JSON.stringify(authData));
  };

  const handleChatSelect = (chatId: string) => {
    setCurrentChatId(chatId);
    setMessages(MOCK_MESSAGES);
    setView('chat');
  };

  const handleSendMessage = (text: string, files?: File[]) => {
    // Check if guest needs to provide name
    if (auth.isGuest && !auth.guestName) {
      setShowGuestNamePrompt(true);
      // Store the pending message
      localStorage.setItem('pendingMessage', JSON.stringify({ text, files }));
      return;
    }

    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      chatId: currentChatId!,
      senderId: auth.isGuest ? 'guest' : user!.id,
      text,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      isOutgoing: true,
      isDelivered: true,
    };

    setMessages(prev => [...prev, newMessage]);

    // Mark as read after delay
    setTimeout(() => {
      setMessages(prev =>
        prev.map(msg =>
          msg.id === newMessage.id ? { ...msg, isRead: true } : msg
        )
      );
    }, 1000);

    // If waiting for reply in auto-reply, continue the script
    if (waitingForReply) {
      setWaitingForReply(false);
      continueAutoReply();
    }
  };

  const handleGuestNameSubmit = (name: string) => {
    const authData: AuthState = {
      ...auth,
      guestName: name,
    };
    setAuth(authData);
    localStorage.setItem('guestName', name);
    setShowGuestNamePrompt(false);

    // Send pending message if any
    const pending = localStorage.getItem('pendingMessage');
    if (pending) {
      const { text, files } = JSON.parse(pending);
      localStorage.removeItem('pendingMessage');
      handleSendMessage(text, files);
    }
  };

  const startAutoReply = (account: User) => {
    const script = AUTO_REPLY_SCRIPTS[account.lang];
    if (!script) return;

    const steps = parseAutoReplyScript(script);
    setAutoReplySteps(steps);
    setAutoReplyIndex(0);
    setAutoReplyActive(true);
  };

  const continueAutoReply = () => {
    if (autoReplyIndex >= autoReplySteps.length) {
      setAutoReplyActive(false);
      return;
    }

    const step = autoReplySteps[autoReplyIndex];
    executeAutoReplyStep(step);
  };

  const executeAutoReplyStep = async (step: AutoReplyStep) => {
    const vars = {
      name: user?.name || user?.nickname || 'Chat',
    };

    switch (step.type) {
      case 'sleep':
        setTimeout(() => {
          setAutoReplyIndex(prev => prev + 1);
        }, (step.value as number) * 1000);
        break;

      case 'typing':
        if (step.value === 'start') {
          setIsTyping(true);
        } else {
          setIsTyping(false);
        }
        setAutoReplyIndex(prev => prev + 1);
        break;

      case 'message': {
        const text = replaceMacros(step.value as string, vars);
        const expanded = parseSpintax(text);
        
        const newMessage: Message = {
          id: `msg_${Date.now()}`,
          chatId: currentChatId!,
          senderId: user?.id || 'system',
          text: expanded,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
          isOutgoing: false,
        };

        setMessages(prev => [...prev, newMessage]);
        setAutoReplyIndex(prev => prev + 1);
        break;
      }

      case 'waitReply':
        setWaitingForReply(true);
        // Don't increment index, wait for user message
        break;

      case 'image': {
        const caption = replaceMacros(step.value as string, vars);
        
        const newMessage: Message = {
          id: `msg_${Date.now()}`,
          chatId: currentChatId!,
          senderId: user?.id || 'system',
          text: caption,
          media: [{
            id: `media_${Date.now()}`,
            type: 'photo',
            url: user?.avatar || '',
            caption,
          }],
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
          isOutgoing: false,
        };

        setMessages(prev => [...prev, newMessage]);
        setAutoReplyIndex(prev => prev + 1);
        break;
      }

      case 'pwa': {
        // Check PWA eligibility (simplified)
        const isPWAEligible = 'serviceWorker' in navigator;
        
        if (isPWAEligible) {
          const pwaMessage: Message = {
            id: `msg_${Date.now()}`,
            chatId: currentChatId!,
            senderId: user?.id || 'system',
            text: '$PWA_CARD',
            timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
            isOutgoing: false,
          };
          setMessages(prev => [...prev, pwaMessage]);
          
          // Terminate script
          setAutoReplyActive(false);
          return;
        } else {
          // Skip and continue
          setAutoReplyIndex(prev => prev + 1);
        }
        break;
      }

      case 'push':
        // Trigger push subscription (stub)
        console.log('Push subscription requested');
        toast.info('Push notifications requested');
        setAutoReplyIndex(prev => prev + 1);
        break;
    }
  };

  // Auto-execute next step
  useEffect(() => {
    if (autoReplyActive && !waitingForReply && autoReplyIndex < autoReplySteps.length) {
      const timer = setTimeout(() => {
        continueAutoReply();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [autoReplyActive, autoReplyIndex, waitingForReply]);

  const handleUserUpdate = (updates: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...updates };
      setUser(updated);
      
      const authData = {
        ...auth,
        user: updated,
      };
      setAuth(authData);
      localStorage.setItem('auth', JSON.stringify(authData));
    }
  };

  const handleSaveNote = (note: string) => {
    if (currentChatId) {
      setChats(prev =>
        prev.map(chat =>
          chat.id === currentChatId ? { ...chat, note } : chat
        )
      );
      toast.success('Note saved');
    }
  };

  const handleDeleteChat = () => {
    if (currentChatId) {
      setChats(prev => prev.filter(chat => chat.id !== currentChatId));
      setView('contacts');
      setCurrentChatId(null);
      toast.success('Chat deleted');
    }
  };

  const handlePWAInstall = () => {
    if (currentChatId) {
      setChats(prev =>
        prev.map(chat =>
          chat.id === currentChatId ? { ...chat, hasPWA: true } : chat
        )
      );
    }
  };

  const currentChat = chats.find(c => c.id === currentChatId);

  // Render views
  if (view === 'login') {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  if (view === 'contacts') {
    return (
      <>
        <div className="h-screen flex">
          {/* Desktop: show contact list */}
          <div className="w-full md:w-96 flex-shrink-0">
            <ContactList
              user={user}
              chats={chats}
              onChatSelect={handleChatSelect}
              onUserUpdate={handleUserUpdate}
              onCreateLink={() => setShowPremiumModal(true)}
            />
          </div>

          {/* Desktop: show placeholder when no chat selected */}
          <div className="hidden md:flex flex-1 items-center justify-center bg-gradient-to-br from-purple-100 to-purple-200">
            <div className="text-center text-gray-500">
              <p>Select a chat to start messaging</p>
            </div>
          </div>
        </div>

        <PremiumModal
          isOpen={showPremiumModal}
          onClose={() => setShowPremiumModal(false)}
        />
        <Toaster />
      </>
    );
  }

  if (view === 'chat' && currentChat) {
    return (
      <>
        <div className="flex h-screen">
          {/* Desktop: show contact list */}
          <div className="hidden md:block md:w-96 flex-shrink-0">
            <ContactList
              user={user}
              chats={chats}
              onChatSelect={handleChatSelect}
              onUserUpdate={handleUserUpdate}
              onCreateLink={() => setShowPremiumModal(true)}
            />
          </div>

          {/* Chat screen */}
          <div className="flex-1">
            <ChatScreen
              chat={currentChat}
              messages={messages}
              currentUser={user}
              isTyping={isTyping}
              onBack={() => setView('contacts')}
              onSendMessage={handleSendMessage}
              onSaveNote={handleSaveNote}
              onDeleteChat={handleDeleteChat}
              onPWAInstall={handlePWAInstall}
            />
          </div>
        </div>

        <GuestNamePrompt
          isOpen={showGuestNamePrompt}
          onSubmit={handleGuestNameSubmit}
        />

        <PremiumModal
          isOpen={showPremiumModal}
          onClose={() => setShowPremiumModal(false)}
        />

        <Toaster />
      </>
    );
  }

  return null;
}


