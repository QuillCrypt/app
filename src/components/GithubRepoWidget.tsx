import React from 'react';

interface GithubRepoWidgetProps {
  owner: string;
  name: string;
  description: string;
  stars: string;
  forks: string;
  language: string;
  languageColor?: string;
}

const GithubRepoWidget: React.FC<GithubRepoWidgetProps> = ({
  owner,
  name,
  description,
  stars,
  forks,
  language,
  languageColor = 'bg-yellow-400'
}) => {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-lg p-4 w-full sm:w-[400px]">
      <div className="flex items-start gap-3 mb-2">
        <span className="material-symbols-outlined text-outline mt-0.5">folder</span>
        <div>
          <h3 className="font-h2 text-primary text-[16px] leading-tight hover:underline cursor-pointer">
            {owner} / {name}
          </h3>
          <p className="font-body-md text-on-surface-variant text-[13px] mt-1 leading-snug">
            {description}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-4 mt-4 mb-4">
        <div className="flex items-center gap-1.5 text-on-surface-variant">
          <span className="material-symbols-outlined text-[16px]">star</span>
          <span className="font-label-md text-[12px]">{stars}</span>
        </div>
        <div className="flex items-center gap-1.5 text-on-surface-variant">
          <span className="material-symbols-outlined text-[16px]">account_tree</span>
          <span className="font-label-md text-[12px]">{forks}</span>
        </div>
        <div className="flex items-center gap-1.5 text-on-surface-variant ml-auto">
          <div className={`w-2.5 h-2.5 rounded-full ${languageColor}`}></div>
          <span className="font-label-md text-[12px]">{language}</span>
        </div>
      </div>
      
      <div className="flex gap-2 w-full pt-3 border-t border-outline-variant/30">
        <button className="flex-1 flex justify-center items-center gap-2 bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-md py-1.5 px-3 rounded-md transition-colors border border-outline-variant/50">
          <span className="material-symbols-outlined text-[18px]">star</span>
          Star
        </button>
        <button className="flex-1 flex justify-center items-center gap-2 bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-md py-1.5 px-3 rounded-md transition-colors border border-outline-variant/50">
          <span className="material-symbols-outlined text-[18px]">account_tree</span>
          Fork
        </button>
      </div>
    </div>
  );
};

export default GithubRepoWidget;
