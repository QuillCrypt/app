import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const GithubPermissionsDesktop = () => {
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
    <div className="bg-background text-on-background min-h-screen flex items-center justify-center font-body-md antialiased p-margin-desktop">
      <main className="w-full max-w-4xl">
        <div className="bg-surface-container rounded-2xl shadow-2xl border border-outline-variant/30 p-xl space-y-xl relative overflow-hidden">
          <div className="flex items-center space-x-md border-b border-outline-variant/20 pb-lg">
            <button onClick={() => navigate('/login')} className="p-sm hover:bg-surface-variant rounded-full transition-colors">
              <span className="material-symbols-outlined text-on-surface">arrow_back</span>
            </button>
            <h1 className="font-display text-headline-md text-on-surface">GitHub Permissions</h1>
          </div>

          <div className="grid md:grid-cols-[1fr,1.2fr] gap-xl items-start">
            <div className="space-y-lg">
              <div className="space-y-md">
                <p className="text-on-surface-variant font-body-lg">
                  Select the features you want to enable for QuillCrypt.
                </p>
                <p className="text-on-surface-variant/80 font-body-md">
                  These permissions allow QuillCrypt to interact with GitHub on your behalf for specific actions you trigger within the chat interface.
                </p>
              </div>
              
              <div className="space-y-sm bg-surface-bright/50 p-md rounded-xl border border-outline-variant/30">
                <p className="font-label-sm text-outline leading-relaxed">
                  While the app doesn't directly communicate with the GitHub API, no data is saved on the server.
                </p>
                <p className="font-label-sm text-outline leading-relaxed">
                  These permissions are only used to increase usability of QuillCrypt. We will never use these permissions to do actions on your behalf without your interaction/consent.
                </p>
              </div>
            </div>
            
            <div className="space-y-lg">
              <div className="space-y-sm">
                {[
                  { id: 'user:follow', label: 'Follow/Unfollow users', description: 'Allows QuillCrypt to follow/unfollow users from chat.' },
                  { id: 'public_repo', label: 'Star/Fork public repos', description: 'Grants QuillCrypt permission to star/unstar and fork public repos for you.' },
                  { id: 'notifications', label: 'Read GitHub notifications', description: 'Grants QuillCrypt access to read your notifications from GitHub.' },
                ].map((item) => (
                  <div 
                    key={item.id}
                    onClick={() => handleToggle(item.id as keyof typeof permissions)}
                    className="flex items-start space-x-md p-md bg-surface-bright border border-outline-variant/50 rounded-xl cursor-pointer hover:bg-surface-variant transition-all hover:shadow-sm"
                  >
                    <div className={`mt-1 w-5 h-5 border-2 rounded flex items-center justify-center transition-colors ${permissions[item.id as keyof typeof permissions] ? 'bg-primary border-primary' : 'border-outline'}`}>
                      {permissions[item.id as keyof typeof permissions] && <span className="material-symbols-outlined text-on-primary text-[16px] font-bold">check</span>}
                    </div>
                    <div className="flex-1">
                      <p className="font-label-lg text-on-surface">{item.label}</p>
                      <p className="font-body-sm text-on-surface-variant">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => navigate('/chats')}
                className="w-full bg-primary hover:bg-primary/90 text-on-primary font-label-lg py-md rounded-xl transition-all active:scale-[0.98] shadow-lg hover:shadow-primary/20"
              >
                Continue with Selected Permissions
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GithubPermissionsDesktop;
