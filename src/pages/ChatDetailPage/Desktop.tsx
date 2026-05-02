import { useParams } from 'react-router-dom';
import GithubRepoWidget from '../../components/GithubRepoWidget';
import GithubProfileWidget from '../../components/GithubProfileWidget';

const ChatDetailDesktop = () => {
  useParams();

  // Mock data for the specific chat
  const chatInfo = {
    name: "Alexander Maximilian von H...",
    status: "Online",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhorH3WHFOhcXWdBOP_YB_95-6DiR2sVMt0t5sgMjEpkzuPtvnXsVJBk64tg3m3Jx4R_6ZWVupXxyQm3dNwaia6Wb0hKhi_zvKZS0EbJvUXhg_GeWk3dSx3g2uVFfNRQoWybIuGsnY8GuBqzJOTy7x7Q8g2xq12y_pwO9w6Eu7Ik2t30_1NCKxhjI_o6bfUE7n63F3ukCPtIG_yutjtmQDV877QArweePsY8-TuPw9yB7cq1Yd_uQThFWNmbmIa0-LjjWy_IlfkV8"
  };

  const messages = [
    { id: 1, text: "I've been looking over the new component architecture for the messaging module.", time: "10:38 AM", sender: "incoming" },
    { id: 2, text: "Check out this repo, it's pretty standard for UI work now.", time: "10:42 AM", sender: "incoming", widget: { type: 'repo' } },
    { id: 3, text: "Ah, good catch. We need to enforce the Conflict Resolution Protocol.", time: "10:45 AM", sender: "outgoing", status: "done_all" },
    { id: 4, text: "Yeah, mostly built by Dan. Here's his profile.", time: "10:48 AM", sender: "outgoing", widget: { type: 'profile' }, status: "done_all" },
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-background relative z-10">
      {/* Chat Header */}
      <header className="flex items-center justify-between px-6 py-4 h-[72px] border-b border-outline-variant/30 bg-surface-container shrink-0">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img alt="Avatar" className="w-10 h-10 rounded-full object-cover" src={chatInfo.avatar} />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-surface-container"></div>
          </div>
          <div>
            <h2 className="font-h2 text-[16px] leading-tight text-on-background">{chatInfo.name}</h2>
            <p className="font-label-sm text-label-sm text-primary font-normal">{chatInfo.status}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-outline">
          <button className="hover:text-on-background transition-colors"><span className="material-symbols-outlined">call</span></button>
          <button className="hover:text-on-background transition-colors"><span className="material-symbols-outlined">videocam</span></button>
          <button className="hover:text-on-background transition-colors"><span className="material-symbols-outlined">search</span></button>
          <div className="w-px h-6 bg-outline-variant mx-1"></div>
          <button className="hover:text-on-background transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
        </div>
      </header>

      {/* Message Canvas */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBp7Y9trl-gG-CKjdRh6q75hEBhy4zb9KJ3PFnaryI6qiZyfEsKCMLMey-fJpavC54hv7ZrYO1lC288TUf1IQugwWICgb9glPTd1ba45xAo0L4bbuCTIGVxGiTwzQTIe_Qk7o2koT_rJiMJHc_lliiBAwitsKurDQkYGHwZ-LjFLim1kwQnrkkU3-89ep1o7biJkfLwD4fDbEUrOQATZpD5uuQpM99C0NzqefZBlBkYDMgPHOzS9gWwOwG-q6qxqRGpUvg3y0_cmbA')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="absolute inset-0 bg-background/90 z-0 pointer-events-none"></div>
        <div className="relative z-10 flex flex-col space-y-6">
          <div className="flex justify-center my-4">
            <span className="bg-surface-container px-3 py-1 rounded-full font-label-sm text-label-sm text-outline shadow-sm border border-outline-variant/30">Today</span>
          </div>
          
          {messages.map(msg => (
            <div key={msg.id} className={`flex items-end gap-2 max-w-[80%] ${msg.sender === 'outgoing' ? 'self-end flex-row-reverse' : 'self-start'}`}>
              {msg.sender === 'incoming' && <img alt="Avatar" className="w-8 h-8 rounded-full mb-1" src={chatInfo.avatar} />}
              <div className="flex flex-col gap-1">
                <div className={`${msg.sender === 'outgoing' ? 'bg-primary-container text-on-primary-container rounded-br-sm' : 'bg-surface-container rounded-bl-sm'} p-3 rounded-2xl shadow-sm border border-outline-variant/20`}>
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
                </div>
                <div className={`flex items-center gap-1 ${msg.sender === 'outgoing' ? 'justify-end' : 'justify-start'} mr-1`}>
                  <span className="font-label-sm text-[10px] text-outline">{msg.time}</span>
                  {msg.sender === 'outgoing' && <span className="material-symbols-outlined text-[14px] text-primary icon-fill">{msg.status}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="px-6 py-4 bg-surface-container border-t border-outline-variant/30 shrink-0 z-20">
        <div className="flex items-end gap-3 bg-background rounded-xl p-2 border border-outline-variant focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
          <button className="p-2 text-outline hover:text-primary transition-colors shrink-0">
            <span className="material-symbols-outlined">attach_file</span>
          </button>
          <textarea className="flex-1 bg-transparent border-none focus:ring-0 text-on-background placeholder-outline resize-none max-h-32 py-2 font-body-md outline-none no-scrollbar" placeholder="Write a message..." rows={1} style={{ minHeight: '40px' }}></textarea>
          <div className="flex items-center gap-1 shrink-0 pb-1">
            <button className="p-2 text-outline hover:text-on-background transition-colors">
              <span className="material-symbols-outlined">mood</span>
            </button>
            <button className="p-2 bg-primary text-on-primary rounded-lg hover:bg-primary-container transition-colors shadow-sm ml-1 flex items-center justify-center w-10 h-10">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ChatDetailDesktop;
