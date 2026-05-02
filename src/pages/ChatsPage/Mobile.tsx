import { useNavigate } from 'react-router-dom';

const ChatsPage = () => {
  const navigate = useNavigate();

  const chats = [
    {
      id: 1,
      name: "Alexander Maximilian von H...",
      message: "The revised specs look solid. Let's proceed with the dark theme deployment.",
      time: "10:42 AM",
      unread: 2,
      online: true,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhorH3WHFOhcXWdBOP_YB_95-6DiR2sVMt0t5sgMjEpkzuPtvnXsVJBk64tg3m3Jx4R_6ZWVupXxyQm3dNwaia6Wb0hKhi_zvKZS0EbJvUXhg_GeWk3dSx3g2uVFfNRQoWybIuGsnY8GuBqzJOTy7x7Q8g2xq12y_pwO9w6Eu7Ik2t30_1NCKxhjI_o6bfUE7n63F3ukCPtIG_yutjtmQDV877QArweePsY8-TuPw9yB7cq1Yd_uQThFWNmbmIa0-LjjWy_IlfkV8"
    },
    {
      id: 2,
      name: "Sarah Jenkins",
      message: "Can you send over the Figma file when you have a moment?",
      time: "Yesterday",
      unread: 0,
      online: false,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYSrNxtUJOtCalvMtLStjn0h33zJ-qDAj-JQNpUyBKJPDwJ4T4LrIPGXDJsWIB26N6oLUrDPbahOytpuf2qrlVVqNLC2RP7lBlqTm0g94T6zFtQbWp_oXmZjNr9iqgrmqjhPU49XlEuKuls2fXimNwWpXW5HaI5ollR_OJz-o-J1FrRonr4fx-QZK4530mjojMsodSBuSq5ZUpcxzxH_gBh8gmYHV866amkT5iI6b5TGdY1VyoyiWExy2zqBeaSsitemhABe2h5cc"
    },
    {
      id: 3,
      name: "Design System Team",
      message: "Mike: We need to update the shadow tokens for dark mode panels.",
      time: "Tuesday",
      unread: 0,
      avatar: null,
      initial: "D"
    }
  ];

  return (
    <div className="bg-background text-on-background font-body-md h-screen w-full overflow-hidden flex flex-col md:flex-row">
      
      {/* Mobile Top App Bar */}
      <header className="md:hidden flex justify-between items-center w-full px-4 h-16 bg-surface-container-lowest border-b border-outline-variant/30 shadow-none z-40">
        <div className="flex items-center gap-3">
          <img 
            alt="User Avatar" 
            className="w-8 h-8 rounded-full object-cover border border-outline-variant" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR_TULT3eWDsTricOM95uWYD3qADsvDTzy-Cwkse5QX_cgmm0ZXufJeWyoF_NsqINHnDA8nmAfmy1FiCetEVJUp1v_Q5jbTkssV2obYwdpJm2LSQHV-Tcr9yZmc8qqg0dfxHJ1qTVynys40N8RjsnmSfyip-h4Bho7UH21uoRZX0tIVpXw2vJQ4gIV_3KDk-zzx6n_HDU_cCzHbWv__SoTND8_PJALHY42PTHj7zrqSllZCqNavCquAlhjvdNiKUPP4QzjUrmdOcA"
          />
          <h1 className="text-primary font-bold text-xl font-h1">Chats</h1>
        </div>
        <button className="p-2 text-on-surface-variant hover:text-on-background transition-colors">
          <span className="material-symbols-outlined">search</span>
        </button>
      </header>

      {/* Navigation Sidebar (Desktop) */}
      <nav className="hidden md:flex flex-col h-full w-20 bg-surface-container-lowest py-4 items-center justify-between border-r border-outline-variant/30 z-30 shrink-0">
        <div className="flex flex-col items-center gap-6 w-full">
          <div className="mb-4">
            <img 
              alt="Profile" 
              className="w-10 h-10 rounded-full object-cover border-2 border-primary cursor-pointer" 
              onClick={() => navigate('/profile')}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR_TULT3eWDsTricOM95uWYD3qADsvDTzy-Cwkse5QX_cgmm0ZXufJeWyoF_NsqINHnDA8nmAfmy1FiCetEVJUp1v_Q5jbTkssV2obYwdpJm2LSQHV-Tcr9yZmc8qqg0dfxHJ1qTVynys40N8RjsnmSfyip-h4Bho7UH21uoRZX0tIVpXw2vJQ4gIV_3KDk-zzx6n_HDU_cCzHbWv__SoTND8_PJALHY42PTHj7zrqSllZCqNavCquAlhjvdNiKUPP4QzjUrmdOcA"
            />
          </div>
          <button className="flex flex-col items-center justify-center p-3 rounded-lg text-primary font-semibold bg-surface-container-high w-14 h-14 transition-all">
            <span className="material-symbols-outlined icon-fill">chat</span>
            <span className="font-label-sm text-[10px] mt-1">Chats</span>
          </button>
          <button className="flex flex-col items-center justify-center p-3 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-background w-14 h-14 transition-all">
            <span className="material-symbols-outlined">person</span>
            <span className="font-label-sm text-[10px] mt-1">Contacts</span>
          </button>
          <button className="flex flex-col items-center justify-center p-3 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-background w-14 h-14 transition-all">
            <span className="material-symbols-outlined">call</span>
            <span className="font-label-sm text-[10px] mt-1">Calls</span>
          </button>
        </div>
        <button 
          onClick={() => navigate('/settings')}
          className="flex flex-col items-center justify-center p-3 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-background w-14 h-14 transition-all"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-label-sm text-[10px] mt-1">Settings</span>
        </button>
      </nav>

      {/* List Pane (Conversations) */}
      <aside className="w-full md:w-[320px] lg:w-[380px] h-full flex-col bg-surface-container border-r border-outline-variant/30 flex-shrink-0 flex z-20">
        <div className="px-4 py-4 flex flex-col gap-4 border-b border-outline-variant/30">
          <div className="hidden md:flex justify-between items-center">
            <h2 className="font-h2 text-h2 text-on-background">Chats</h2>
            <button className="text-on-surface-variant hover:text-on-background p-1">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
          <div className="relative w-full group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-outline group-focus-within:text-primary transition-colors text-sm">search</span>
            </div>
            <input 
              className="w-full pl-10 pr-4 py-2 bg-background border border-transparent rounded-lg text-on-background placeholder-outline focus:outline-none focus:border-b-2 focus:border-b-primary focus:bg-surface-container-lowest transition-all font-body-md" 
              placeholder="Search chats..." 
              type="text"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-2">
          {chats.map(chat => (
            <div 
              key={chat.id}
              onClick={() => navigate(`/chat/${chat.id}`)}
              className={`flex items-center gap-3 px-4 py-3 h-[72px] cursor-pointer transition-colors group relative ${chat.id === 1 ? 'bg-surface-container-highest' : 'hover:bg-surface-container-high'}`}
            >
              {chat.id === 1 && <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-primary"></div>}
              <div className="relative flex-shrink-0">
                {chat.avatar ? (
                  <img alt="Avatar" className="w-12 h-12 rounded-full object-cover" src={chat.avatar} />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center text-primary font-h2 text-lg">
                    {chat.initial}
                  </div>
                )}
                {chat.online && (
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-primary rounded-full border-2 border-surface-container-highest"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-label-md text-label-md text-on-background truncate pr-2">{chat.name}</h3>
                  <span className={`font-label-sm text-[10px] whitespace-nowrap ${chat.unread > 0 ? 'text-primary' : 'text-outline'}`}>{chat.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="font-body-md text-[13px] text-on-surface-variant truncate">{chat.message}</p>
                  {chat.unread > 0 && (
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 ml-2">
                      <span className="font-label-sm text-[10px] text-on-primary">{chat.unread}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Chat Pane (Desktop Placeholder) */}
      <main className="hidden md:flex flex-1 flex-col h-full bg-background relative z-10 items-center justify-center text-center p-8">
        <div className="max-w-md space-y-4">
          <div className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-outline text-[40px]">forum</span>
          </div>
          <h2 className="font-h2 text-h2 text-on-surface">Select a chat to start messaging</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Connect with your colleagues and friends in a secure environment.
          </p>
        </div>
      </main>

      {/* Mobile Bottom Nav Bar */}
      <nav className="md:hidden flex justify-around items-center h-16 px-6 bg-surface-container-lowest border-t border-outline-variant/30 shadow-lg fixed bottom-0 w-full z-50 rounded-t-lg">
        <button className="flex flex-col items-center justify-center text-primary pb-1">
          <span className="material-symbols-outlined icon-fill">chat</span>
          <span className="font-sans text-[12px] font-medium mt-1">Chats</span>
        </button>
        <button className="flex flex-col items-center justify-center text-on-surface-variant pb-1">
          <span className="material-symbols-outlined">person</span>
          <span className="font-sans text-[12px] font-medium mt-1">Contacts</span>
        </button>
        <button 
          onClick={() => navigate('/settings')}
          className="flex flex-col items-center justify-center text-on-surface-variant pb-1"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-sans text-[12px] font-medium mt-1">Settings</span>
        </button>
      </nav>
    </div>
  );
};

export default ChatsPage;
