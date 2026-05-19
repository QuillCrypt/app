import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (path: string) => {
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      navigate(path);
    }, 2000);
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex items-center justify-center font-body-md antialiased selection:bg-primary-container selection:text-on-primary-container relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-container-low to-background">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      {isLoading && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background/60 backdrop-blur-md transition-all duration-300">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
          <p className="mt-md font-label-lg text-primary animate-pulse">Establishing Secure Session...</p>
        </div>
      )}

      <main className="w-full max-w-md px-margin-mobile md:px-margin-desktop z-10">
        <div className={`bg-surface-container rounded-xl shadow-2xl border border-outline-variant/30 overflow-hidden flex flex-col p-lg md:p-xl space-y-xl relative transition-all duration-500 ${isLoading ? 'opacity-50 scale-95 pointer-events-none' : ''} before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary/5 before:to-transparent before:pointer-events-none`}>
          
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-surface-bright rounded-full flex items-center justify-center border border-outline-variant/50 shadow-inner relative overflow-hidden">
              <span className="material-symbols-outlined text-primary text-[40px] icon-fill">
                shield
              </span>
              <div className="absolute inset-0 bg-primary/20 blur-md rounded-full pointer-events-none"></div>
            </div>
          </div>

          <div className="text-center space-y-sm">
            <h1 className="font-display text-display text-on-surface">Welcome Back</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[280px] mx-auto">
              Secure, high-performance conversations start here.
            </p>
          </div>

          <div className="pt-sm space-y-md">
            <button 
              onClick={() => handleLogin('/chats')}
              className="w-full flex items-center justify-center space-x-md bg-surface-bright hover:bg-surface-variant border border-outline-variant/50 transition-all duration-200 rounded-lg py-md px-lg font-label-md text-label-md text-on-surface shadow-sm group hover:-translate-y-0.5 active:scale-95"
            >
              <svg aria-hidden="true" className="w-5 h-5 fill-current text-on-surface group-hover:text-primary transition-colors" viewBox="0 0 24 24">
                <path clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" fillRule="evenodd"></path>
              </svg>
              <span>Login with GitHub</span>
            </button>
            <button 
              onClick={() => handleLogin('/login/github-permissions')}
              className="w-full flex items-center justify-center space-x-md bg-transparent hover:bg-surface-variant/50 border border-outline-variant/30 transition-all duration-200 rounded-lg py-md px-lg font-label-md text-label-md text-on-surface-variant active:scale-95"
            >
              <span className="material-symbols-outlined text-outline text-[20px]">settings_accessibility</span>
              <span>Login with GitHub (Limited)</span>
            </button>
          </div>

          <div className="text-center pt-md border-t border-outline-variant/20">
            <p className="font-label-sm text-label-sm text-outline">
              By continuing, you agree to our <a className="text-primary hover:text-primary-fixed underline decoration-primary/30 underline-offset-2 transition-colors" href="#">Terms of Service</a> and <a className="text-primary hover:text-primary-fixed underline decoration-primary/30 underline-offset-2 transition-colors" href="#">Privacy Policy</a>.
            </p>
          </div>

          <div className="mt-xl flex items-center justify-center gap-xs text-secondary opacity-80 md:hidden">
            <span className="material-symbols-outlined text-[16px] icon-fill">lock</span>
            <span className="font-label-md text-label-md">End-to-End Encrypted</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
