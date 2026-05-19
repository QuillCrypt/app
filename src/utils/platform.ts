import { platform } from "@tauri-apps/plugin-os";

const isTauri = () => "__TAURI_INTERNALS__" in window;

export const isMobile = () => {
  if (isTauri()) {
    try {
      const tauriPlatform = platform();
      if (tauriPlatform === 'android' || tauriPlatform === 'ios') {
        return true;
      }
    } catch (e) {
      console.error("Failed to get platform from Tauri:", e);
    }
  }

  // fallback for browser or if Tauri call fails
  return window.innerWidth < 768;
};

export const isDesktop = () => !isMobile();

export const PLATFORM = import.meta.env.VITE_PLATFORM || (isMobile() ? 'mobile' : 'desktop');
