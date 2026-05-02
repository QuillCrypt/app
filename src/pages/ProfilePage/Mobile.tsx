import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      {/* Top App Bar */}
      <header className="bg-surface-container flex justify-between items-center w-full px-4 h-16 border-b border-outline-variant shadow-none sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="text-primary hover:text-primary-container transition-colors rounded-full p-2 hover:bg-surface-variant flex items-center justify-center"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-h1 text-h1 text-on-surface">Profile</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center py-6 px-4 md:px-lg max-w-2xl mx-auto w-full gap-lg">
        {/* Profile Avatar Section */}
        <section className="flex flex-col items-center gap-4 w-full relative">
          <div className="relative">
            <img 
              alt="User Avatar" 
              className="w-32 h-32 rounded-full object-cover border-4 border-surface shadow-lg" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBR_TULT3eWDsTricOM95uWYD3qADsvDTzy-Cwkse5QX_cgmm0ZXufJeWyoF_NsqINHnDA8nmAfmy1FiCetEVJUp1v_Q5jbTkssV2obYwdpJm2LSQHV-Tcr9yZmc8qqg0dfxHJ1qTVynys40N8RjsnmSfyip-h4Bho7UH21uoRZX0tIVpXw2vJQ4gIV_3KDk-zzx6n_HDU_cCzHbWv__SoTND8_PJALHY42PTHj7zrqSllZCqNavCquAlhjvdNiKUPP4QzjUrmdOcA"
            />
            <button className="absolute bottom-0 right-0 bg-primary hover:bg-primary-container text-on-primary rounded-full p-3 shadow-lg transition-transform hover:scale-105 flex items-center justify-center">
              <span className="material-symbols-outlined icon-fill text-[20px]">edit</span>
            </button>
          </div>
          <div className="text-center">
            <h2 className="font-h2 text-h2 text-on-surface">Alex Mercer</h2>
            <p className="font-body-md text-body-md text-secondary">online</p>
          </div>
        </section>

        {/* Profile Details Section */}
        <section className="w-full bg-surface-container rounded-xl shadow-lg border border-outline-variant overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-outline-variant hover:bg-surface-variant transition-colors cursor-pointer group">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm text-primary mb-1 uppercase tracking-wider">Display Name</span>
              <span className="font-body-lg text-body-lg text-on-surface">Alex Mercer</span>
            </div>
            <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">edit</span>
          </div>
          <div className="flex items-center justify-between p-4 border-b border-outline-variant hover:bg-surface-variant transition-colors cursor-pointer group">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm text-primary mb-1 uppercase tracking-wider">About</span>
              <span className="font-body-lg text-body-lg text-on-surface">UX Designer | Coffee Enthusiast</span>
            </div>
            <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">edit</span>
          </div>
          <div className="flex items-center justify-between p-4 hover:bg-surface-variant transition-colors cursor-pointer group">
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm text-primary mb-1 uppercase tracking-wider">Phone Number</span>
              <span className="font-body-lg text-body-lg text-on-surface">+1 555 0192 837</span>
            </div>
            <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">edit</span>
          </div>
        </section>

        {/* Settings Section */}
        <section className="w-full flex flex-col gap-4 mt-4">
          <h3 className="font-label-sm text-label-sm text-secondary uppercase tracking-widest px-4">Settings</h3>
          <div className="bg-surface-container rounded-xl shadow-lg border border-outline-variant overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-outline-variant hover:bg-surface-variant transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary">lock</span>
                <span className="font-body-lg text-body-lg text-on-surface">Privacy and Security</span>
              </div>
              <span className="material-symbols-outlined text-outline">chevron_right</span>
            </div>
            <div className="flex items-center justify-between p-4 border-b border-outline-variant hover:bg-surface-variant transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary">notifications</span>
                <span className="font-body-lg text-body-lg text-on-surface">Notifications and Sounds</span>
              </div>
              <span className="material-symbols-outlined text-outline">chevron_right</span>
            </div>
            <div className="flex items-center justify-between p-4 hover:bg-surface-variant transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary">data_usage</span>
                <span className="font-body-lg text-body-lg text-on-surface">Data and Storage</span>
              </div>
              <span className="material-symbols-outlined text-outline">chevron_right</span>
            </div>
          </div>
        </section>

        {/* Log Out Action */}
        <section className="w-full mt-4 mb-lg">
          <button 
            onClick={() => navigate('/')}
            className="w-full bg-surface-container hover:bg-surface-variant border border-error-container text-error rounded-xl p-4 flex items-center justify-center gap-2 shadow-lg transition-colors font-body-lg text-body-lg font-semibold group"
          >
            <span className="material-symbols-outlined text-error group-hover:scale-110 transition-transform">logout</span>
            Log Out
          </button>
        </section>
      </main>
    </div>
  );
};

export default ProfilePage;
