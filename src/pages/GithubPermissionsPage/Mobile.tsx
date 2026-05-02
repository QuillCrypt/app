import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const GithubPermissionsMobile = () => {
  const navigate = useNavigate();
  const [permissions, setPermissions] = useState({
    'user:follow': false,
    'public_repo': false,
    'notifications': false,
  });

  const handleToggle = (key: keyof typeof permissions) => {
    setPermissions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-background text-on-background min-h-screen font-body-md antialiased flex flex-col">
      <header className="p-md flex items-center space-x-md border-b border-outline-variant/30 bg-surface-container">
        <button onClick={() => navigate('/login')} className="p-sm active:bg-surface-variant rounded-full transition-colors">
          <span className="material-symbols-outlined text-on-surface">arrow_back</span>
        </button>
        <h1 className="font-display text-title-lg text-on-surface">GitHub Permissions</h1>
      </header>

      <main className="flex-1 p-md space-y-lg overflow-y-auto">
        <p className="text-on-surface-variant font-body-md">Enable features for QuillCrypt:</p>
        
        <div className="space-y-md">
          {[
            { id: 'user:follow', label: 'Follow Users', description: 'Allows QuillCrypt to follow/unfollow users from chat.' },
            { id: 'public_repo', label: 'Star/Fork Repos', description: 'Grants QuillCrypt permission to star/unstar and fork public repos for you.' },
            { id: 'notifications', label: 'Read Notifications', description: 'Grants QuillCrypt access to read your notifications from GitHub.' },
          ].map((item) => (
            <div 
              key={item.id}
              onClick={() => handleToggle(item.id as keyof typeof permissions)}
              className="flex items-start space-x-md p-md bg-surface-container-low border border-outline-variant/30 rounded-xl active:bg-surface-variant transition-colors shadow-sm"
            >
              <div className={`mt-1 w-6 h-6 border-2 rounded-md flex items-center justify-center transition-colors ${permissions[item.id as keyof typeof permissions] ? 'bg-primary border-primary' : 'border-outline'}`}>
                {permissions[item.id as keyof typeof permissions] && <span className="material-symbols-outlined text-on-primary text-[18px] font-bold">check</span>}
              </div>
              <div className="flex-1">
                <p className="font-label-lg text-on-surface">{item.label}</p>
                <p className="font-body-sm text-on-surface-variant leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="p-md space-y-md border-t border-outline-variant/20 bg-surface-container">
        <button 
          onClick={() => navigate('/chats')}
          className="w-full bg-primary active:bg-primary/90 text-on-primary font-label-lg py-md rounded-xl transition-all active:scale-[0.98] shadow-lg"
        >
          Continue
        </button>
        
        <div className="space-y-sm text-center px-sm">
          <p className="font-label-sm text-outline leading-tight">
            While the app doesn't directly communicate with the GitHub API, no data is saved on the server.
          </p>
          <p className="font-label-sm text-outline leading-tight">
            These permissions are only used to increase usability. We will never act without your interaction/consent.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default GithubPermissionsMobile;
