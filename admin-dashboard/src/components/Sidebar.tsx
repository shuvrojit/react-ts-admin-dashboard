import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 h-screen p-4 text-white bg-gray-800">
      <h2 className="mb-10 text-2xl font-semibold">Admin</h2>
      <nav>
        <ul>
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `flex items-center p-2 rounded-md ${
                  isActive ? 'bg-gray-700' : 'hover:bg-gray-700'
                }`
              }
            >
              <Home className="w-5 h-5 mr-3" />
              Dashboard
            </NavLink>
          </li>
          <li className="mt-2">
            <NavLink
              to="/users"
              className={({ isActive }) =>
                `flex items-center p-2 rounded-md ${
                  isActive ? 'bg-gray-700' : 'hover:bg-gray-700'
                }`
              }
            >
              <Users className="w-5 h-5 mr-3" />
              Users
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
