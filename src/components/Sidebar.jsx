import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FolderUp, FolderGit2, LogOut, HelpCircle, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Upload', path: '/upload', icon: <FolderUp size={20} /> },
    { name: 'Help', path: '/help', icon: <HelpCircle size={20} /> },
    { name: 'Maintenance', path: '/maintenance', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex flex-col w-72 h-screen px-6 py-10 glass-sidebar shadow-2xl z-50">
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
          <FolderGit2 className="text-white" size={28} />
        </div>
        <h2 className="text-3xl font-black text-white tracking-tight">Zeno</h2>
      </div>

      <div className="flex flex-col justify-between flex-1">
        <nav>
          <ul className="space-y-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={isActive ? 'nav-link-active' : 'nav-link'}
                  >
                    {item.icon}
                    <span className="font-semibold">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="pt-6 border-t border-slate-800">
          <button
            onClick={logout}
            className="flex items-center w-full px-5 py-4 text-slate-400 font-bold rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 group"
          >
            <LogOut size={20} className="mr-4 group-hover:-translate-x-1 transition-transform" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
