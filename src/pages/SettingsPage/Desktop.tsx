import { useNavigate } from 'react-router-dom';

const SettingsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-background flex h-screen overflow-hidden font-body-md text-body-md">
      {/* Navigation Sidebar (Desktop Style) */}
      <div className="bg-surface-container-lowest h-full w-80 rounded-r-lg divide-y divide-outline-variant/30 shadow-2xl flex flex-col py-4 flex-shrink-0 z-20 border-r border-outline-variant/30 hidden lg:flex">
        <div className="px-6 pb-6 pt-2 flex flex-col items-start gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-surface-container ring-2 ring-primary/30 relative">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR_TULT3eWDsTricOM95uWYD3qADsvDTzy-Cwkse5QX_cgmm0ZXufJeWyoF_NsqINHnDA8nmAfmy1FiCetEVJUp1v_Q5jbTkssV2obYwdpJm2LSQHV-Tcr9yZmc8qqg0dfxHJ1qTVynys40N8RjsnmSfyip-h4Bho7UH21uoRZX0tIVpXw2vJQ4gIV_3KDk-zzx6n_HDU_cCzHbWv__SoTND8_PJALHY42PTHj7zrqSllZCqNavCquAlhjvdNiKUPP4QzjUrmdOcA"
              alt="User"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-primary font-bold font-h2 text-h2 leading-none">Alex Mercer</span>
            <span className="text-on-surface-variant font-label-md text-label-md mt-1">+1 555 019 2837</span>
            <span className="text-outline font-label-sm text-label-sm">@alex.mercer</span>
          </div>
        </div>
        <nav className="flex-1 flex flex-col gap-1 px-3 pt-4 overflow-y-auto">
          <button onClick={() => navigate('/chats')} className="flex items-center gap-4 px-3 py-3 rounded-md text-on-surface-variant hover:bg-surface-container transition-colors text-sm w-full text-left">
            <span className="material-symbols-outlined text-[20px]">chat</span>
            <span>Back to Chats</span>
          </button>
          <button className="flex items-center gap-4 px-3 py-3 rounded-md bg-surface-container-high text-primary font-semibold text-sm w-full text-left">
            <span className="material-symbols-outlined text-[20px] icon-fill">settings</span>
            <span>Settings</span>
          </button>
        </nav>
      </div>

      {/* Main Settings Pane */}
      <div className="flex-1 bg-background h-full flex flex-col relative overflow-hidden">
        <header className="h-16 flex items-center px-lg border-b border-outline-variant/20 flex-shrink-0 bg-surface-container-lowest">
          <button onClick={() => navigate(-1)} className="mr-4 lg:hidden text-primary">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-h1 text-h1 text-on-surface">Settings</h1>
        </header>

        <div className="flex-1 overflow-y-auto px-lg py-xl flex flex-col items-center">
          <div className="w-full max-w-3xl flex flex-col gap-xl">
            {/* Profile Hero */}
            <div className="bg-surface-container rounded-2xl p-xl flex flex-col md:flex-row items-center md:items-start gap-lg border border-outline-variant/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/10 to-transparent"></div>
              <div className="relative z-10 flex-shrink-0">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-surface-container bg-surface-variant relative shadow-lg">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR_TULT3eWDsTricOM95uWYD3qADsvDTzy-Cwkse5QX_cgmm0ZXufJeWyoF_NsqINHnDA8nmAfmy1FiCetEVJUp1v_Q5jbTkssV2obYwdpJm2LSQHV-Tcr9yZmc8qqg0dfxHJ1qTVynys40N8RjsnmSfyip-h4Bho7UH21uoRZX0tIVpXw2vJQ4gIV_3KDk-zzx6n_HDU_cCzHbWv__SoTND8_PJALHY42PTHj7zrqSllZCqNavCquAlhjvdNiKUPP4QzjUrmdOcA"
                    alt="User"
                  />
                </div>
                <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-primary hover:bg-primary-fixed-dim text-on-primary flex items-center justify-center shadow-lg transition-transform hover:scale-105 border-2 border-surface-container">
                  <span className="material-symbols-outlined text-[20px] icon-fill">edit</span>
                </button>
              </div>
              <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left z-10 mt-4 md:mt-2">
                <h2 className="font-display text-display text-on-surface m-0 leading-tight">Alex Mercer</h2>
                <div className="flex items-center gap-2 mt-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_8px_rgba(157,202,255,0.6)]"></span>
                  <span className="font-label-md text-label-md text-primary tracking-wide uppercase">Online</span>
                </div>
                <p className="font-body-lg text-body-lg text-on-surface-variant mt-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] opacity-70">phone_iphone</span>
                  +1 (555) 019-2837
                </p>
              </div>
            </div>

            {/* Settings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="bg-surface-container rounded-xl p-lg border border-outline-variant/20 hover:border-primary/50 hover:bg-surface-container-high transition-all cursor-pointer group flex flex-col gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-variant flex items-center justify-center text-on-surface group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                  <span className="material-symbols-outlined">lock</span>
                </div>
                <div>
                  <h3 className="font-h2 text-h2 text-on-surface mb-1">Privacy</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Manage your last seen, profile photo visibility, and blocked users.</p>
                </div>
              </div>
              <div className="bg-surface-container rounded-xl p-lg border border-outline-variant/20 hover:border-primary/50 hover:bg-surface-container-high transition-all cursor-pointer group flex flex-col gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-variant flex items-center justify-center text-on-surface group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                  <span className="material-symbols-outlined">notifications</span>
                </div>
                <div>
                  <h3 className="font-h2 text-h2 text-on-surface mb-1">Notifications</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">Customize message alerts, tones, and badge indicators.</p>
                </div>
              </div>
            </div>

            <div className="mt-lg flex justify-center pb-xl">
              <button 
                onClick={() => navigate('/')}
                className="bg-error/10 hover:bg-error/20 text-error border border-error/20 rounded-lg px-xl py-3 flex items-center justify-center gap-2 font-label-md text-label-md transition-colors shadow-sm w-full md:w-auto min-w-[200px]"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
                Log Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
