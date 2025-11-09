import { logout, isAuthenticated } from "../utils/auth";

interface HeaderProps {
  onLogout: () => void;
}

export function Header({ onLogout }: HeaderProps) {
  const handleLogout = () => {
    logout();
    onLogout();
  };

  if (!isAuthenticated()) {
    return null;
  }

  return (
    <header className="bg-gray-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Star Wars Character App</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
