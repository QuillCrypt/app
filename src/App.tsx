import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import LoginPage from "./pages/LoginPage";
import GithubPermissionsPage from "./pages/GithubPermissionsPage";
import ChatsPage from "./pages/ChatsPage";
import ChatDetailPage from "./pages/ChatDetailPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import { onOpenUrl } from "@tauri-apps/plugin-deep-link";

function App() {
  const isTauri = "__TAURI_INTERNALS__" in window;

  useEffect(() => {
    if (!isTauri) return;

    const setupDeepLink = async () => {
      try {
        const unlisten = await onOpenUrl((urls) => {
          console.log(urls);
        });
        return unlisten;
      } catch (e) {
        console.error("Failed to setup deep link:", e);
      }
    };

    const promise = setupDeepLink();

    return () => {
      promise.then((unlisten) => {
        if (unlisten) unlisten();
      });
    };
  }, [isTauri]);

  if (!isTauri) {
    return (
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '1rem',
        fontFamily: 'sans-serif',
        background: '#1a1a1a',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '1.5rem' }}>Platform Not Supported</h1>
        <p>This app must be compiled with Tauri to function correctly.</p>
      </div>
    );
  }
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/login/github-permissions" element={<GithubPermissionsPage />} />
        <Route path="/chats" element={<ChatsPage />}>
          <Route path="chat/:id" element={<ChatDetailPage />} />
        </Route>
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
