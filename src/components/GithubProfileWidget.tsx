import React from 'react';

interface GithubProfileWidgetProps {
  avatar: string;
  name: string;
  username: string;
  bio: string;
  followers: string;
  following: string;
}

const GithubProfileWidget: React.FC<GithubProfileWidgetProps> = ({
  avatar,
  name,
  username,
  bio,
  followers,
  following
}) => {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-lg p-4 w-full sm:w-[320px]">
      <div className="flex items-center gap-4 mb-3">
        <img 
          alt="Profile avatar" 
          className="w-12 h-12 rounded-full border border-outline-variant/50 object-cover" 
          src={avatar}
        />
        <div>
          <h3 className="font-h2 text-on-surface text-[16px] leading-tight">{name}</h3>
          <span className="font-body-md text-outline text-[13px]">@{username}</span>
        </div>
      </div>
      
      <p className="font-body-md text-on-surface-variant text-[14px] mb-4">
        {bio}
      </p>
      
      <div className="flex items-center gap-4 mb-4 text-on-surface-variant">
        <div className="flex items-center gap-1.5 text-[13px]">
          <span className="material-symbols-outlined text-[16px]">group</span>
          <span className="font-semibold text-on-surface">{followers}</span> followers
        </div>
        <div className="flex items-center gap-1.5 text-[13px]">
          <span className="font-semibold text-on-surface">{following}</span> following
        </div>
      </div>
      
      <button className="w-full flex justify-center items-center gap-2 bg-primary hover:bg-primary-container text-on-primary font-label-md py-2 px-4 rounded-md transition-colors">
        Follow
      </button>
    </div>
  );
};

export default GithubProfileWidget;
