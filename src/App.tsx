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
  useEffect(() => {
    const setupDeepLink = async () => {
      const unlisten = await onOpenUrl((urls) => {
        console.log(urls);
      });
      return unlisten;
    };

    const promise = setupDeepLink();

    return () => {
      promise.then((unlisten) => unlisten());
    };
  }, []);

  const isTauri = "__TAURI_INTERNALS__" in window;
  if (!isTauri) {
    return <>This app must be compiled with tauri.</>;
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
