import React from 'react';
import useAuthStore from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

const Header: React.FC = () => {
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="flex items-center justify-end p-4 bg-white shadow-md">
      <button
        onClick={handleLogout}
        className="flex items-center p-2 text-sm text-gray-600 rounded-md hover:bg-gray-100"
      >
        <LogOut className="w-5 h-5 mr-2" />
        Logout
      </button>
    </header>
  );
};

export default Header;
