import { platform } from "@tauri-apps/plugin-os";
export const isMobile = () => {
  const tauriPlatform = platform();
  
  if (tauriPlatform === 'android' || tauriPlatform === 'ios') {
    return true;
  }

  // fallback
  return window.innerWidth < 768;
};

export const isDesktop = () => !isMobile();
console.log(platform())

export const PLATFORM = import.meta.env.VITE_PLATFORM || (isMobile() ? 'mobile' : 'desktop');
