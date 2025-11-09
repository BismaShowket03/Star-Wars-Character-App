import { useState, useEffect } from "react";
import { isAuthenticated, setupTokenRefresh } from "./utils/auth";
import { Login } from "./components/Login";
import { CharacterList } from "./components/CharacterList";
import { Header } from "./components/Header";

function App() {
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    // Check authentication status on mount
    setAuthenticated(isAuthenticated());

    // Set up token refresh
    if (isAuthenticated()) {
      setupTokenRefresh();
    }
  }, []);

  const handleLoginSuccess = () => {
    setAuthenticated(true);
    setupTokenRefresh();
  };

  const handleLogout = () => {
    setAuthenticated(false);
  };

  if (!authenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onLogout={handleLogout} />
      <CharacterList />
    </div>
  );
}

export default App;
