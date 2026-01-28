import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiUser, FiGrid, FiMail } from 'react-icons/fi';

const BottomNav = () => {
  const navLinks = [
    { name: 'Home', path: '/', icon: FiHome },
    { name: 'About', path: '/about', icon: FiUser },
    { name: 'Services', path: '/services', icon: FiGrid },
    { name: 'Contact', path: '/contact', icon: FiMail },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center p-4 md:hidden">
      <nav className="flex w-full max-w-sm items-center justify-around rounded-2xl border border-white/20 bg-white/90 px-2 py-3 shadow-xl shadow-black/5 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/90">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 rounded-xl px-3 py-2 transition-all duration-300 ${
                isActive
                  ? 'scale-105 bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400'
                  : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <link.icon className={`text-xl ${isActive ? 'fill-current' : ''}`} />
                <span className="text-[10px] font-medium">{link.name}</span>
                {isActive && (
                  <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-blue-600 dark:bg-blue-400" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default BottomNav;
