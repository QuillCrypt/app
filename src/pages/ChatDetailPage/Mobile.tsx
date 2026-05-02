import { useNavigate, useParams } from 'react-router-dom';
import GithubRepoWidget from '../../components/GithubRepoWidget';
import GithubProfileWidget from '../../components/GithubProfileWidget';

const ChatDetailMobile = () => {
  const navigate = useNavigate();
  useParams();

  // Mock data for the specific chat
  const chatInfo = {
    name: "Alexander Maximilian von H...",
    status: "Online",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhorH3WHFOhcXWdBOP_YB_95-6DiR2sVMt0t5sgMjEpkzuPtvnXsVJBk64tg3m3Jx4R_6ZWVupXxyQm3dNwaia6Wb0hKhi_zvKZS0EbJvUXhg_GeWk3dSx3g2uVFfNRQoWybIuGsnY8GuBqzJOTy7x7Q8g2xq12y_pwO9w6Eu7Ik2t30_1NCKxhjI_o6bfUE7n63F3ukCPtIG_yutjtmQDV877QArweePsY8-TuPw9yB7cq1Yd_uQThFWNmbmIa0-LjjWy_IlfkV8"
  };

  const messages = [
    { id: 1, text: "Did you get a chance to review the Q3 projection reports I sent over yesterday? The board meeting is coming up quickly.", time: "10:42 AM", sender: "incoming" },
    { id: 2, text: "Yes, I'm looking at them right now. The numbers for the EMEA region look surprisingly strong compared to last quarter.", time: "10:45 AM", sender: "outgoing", status: "done_all" },
    { id: 3, text: "Check out this repo, it's pretty standard for UI work now.", time: "10:48 AM", sender: "incoming", widget: { type: 'repo' } },
    { id: 4, text: "Yeah, mostly built by Dan. Here's his profile.", time: "10:51 AM", sender: "outgoing", widget: { type: 'profile' }, status: "done_all" }
  ];

  return (
    <div className="bg-background text-on-surface h-screen flex flex-col overflow-hidden">
      {/* TopAppBar */}
      <header className="bg-surface-container border-b border-outline-variant/30 flex justify-between items-center w-full px-4 h-16 shrink-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/chats')}
            className="text-primary hover:text-primary-container transition-colors p-2 -ml-2 rounded-full hover:bg-surface-variant/50"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="relative w-10 h-10 shrink-0">
            <img 
              alt={chatInfo.name} 
              className="w-10 h-10 rounded-full object-cover" 
              src={chatInfo.avatar}
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-surface-container"></div>
          </div>
          <div className="flex flex-col">
            <h1 className="font-h2 text-h2 text-on-surface truncate max-w-[200px] md:max-w-md">{chatInfo.name}</h1>
            <span className="font-label-sm text-label-sm text-primary">{chatInfo.status}</span>
          </div>
        </div>
        <button className="text-primary hover:bg-surface-variant/50 p-2 rounded-full transition-colors">
          <span className="material-symbols-outlined">info</span>
        </button>
      </header>

      {/* Chat Canvas */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:px-xl flex flex-col gap-4 bg-background">
        <div className="flex justify-center my-2">
          <span className="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm px-3 py-1 rounded-full">Today</span>
        </div>

        {messages.map(msg => (
          <div 
            key={msg.id} 
            className={`flex flex-col w-full max-w-3xl ${msg.sender === 'outgoing' ? 'items-end self-end' : 'items-start self-start'}`}
          >
            <div className={`${msg.sender === 'outgoing' ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container'} rounded-2xl ${msg.sender === 'outgoing' ? 'rounded-tr-sm' : 'rounded-tl-sm'} p-3 max-w-[90%] md:max-w-[80%] shadow-sm`}>
              <p className="font-body-md text-body-md">{msg.text}</p>
              
              {msg.widget?.type === 'repo' && (
                <div className="mt-3">
                  <GithubRepoWidget 
                    owner="facebook"
                    name="react"
                    description="A declarative, efficient, and flexible JavaScript library for building user interfaces."
                    stars="215k"
                    forks="45k"
                    language="JavaScript"
                  />
                </div>
              )}

              {msg.widget?.type === 'profile' && (
                <div className="mt-3">
                  <GithubProfileWidget 
                    avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuD-MRQg0Jg_-pnT2keUSt_nmRW4hWP8umIVuXiKXeUJtsHJEJ5reJkGoWAQ91chCu51HnaA6vA7DNRoNVnM5TwLAmmzz7OoKylsPH_8PkRhniq22NJSzDI64DcjO8Jrll7KmzzJMHZ0wjJciSSLcIwOMokRI95qBdc8YfH-Duxx8vZqLI2LCEb-UmqizsTb5BpIEP-9BwYDkWrYjZtUjEFn_ucN-sd5XA9Y9A5regDuGvIlGgXvjErF78s4nuDx4--ijHc1CbyptYo"
                    name="Dan Abramov"
                    username="gaearon"
                    bio="Working on React at Meta"
                    followers="82.5k"
                    following="240"
                  />
                </div>
              )}

              <div className="flex justify-end items-center mt-1 gap-1">
                <span className={`font-label-sm text-label-sm ${msg.sender === 'outgoing' ? 'text-on-primary-container/70' : 'text-on-surface-variant/70'} text-[10px]`}>{msg.time}</span>
                {msg.sender === 'outgoing' && <span className="material-symbols-outlined text-[14px] icon-fill">{msg.status}</span>}
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* Bottom Input Bar */}
      <footer className="bg-surface-container border-t border-outline-variant/30 px-4 py-3 shrink-0">
        <div className="flex items-end gap-2 max-w-5xl mx-auto w-full">
          <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-variant/50 rounded-full transition-colors shrink-0 mb-1">
            <span className="material-symbols-outlined">add</span>
          </button>
          <div className="flex-1 bg-background rounded-xl border border-outline-variant/30 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/30 transition-all flex items-end min-h-[44px]">
            <textarea 
              className="w-full bg-transparent border-none focus:ring-0 text-on-surface font-body-md resize-none py-3 px-4 max-h-[120px] outline-none" 
              placeholder="Write a message..." 
              rows={1}
              style={{ minHeight: '44px' }}
            />
            <button className="p-2 m-1 text-on-surface-variant hover:text-on-surface transition-colors shrink-0">
              <span className="material-symbols-outlined">sentiment_satisfied</span>
            </button>
          </div>
          <button className="p-3 bg-primary text-on-primary rounded-full transition-colors shadow-lg shrink-0 mb-0.5 hover:bg-primary-container">
            <span className="material-symbols-outlined icon-fill text-[20px]">send</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatDetailMobile;
