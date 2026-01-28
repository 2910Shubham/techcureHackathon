import React from 'react';
import { NavLink } from 'react-router-dom';

const TopNavbar = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 hidden w-full border-b border-white/10 bg-white/80 px-6 py-4 backdrop-blur-md transition-all md:flex md:items-center md:justify-between dark:border-zinc-800 dark:bg-zinc-900/80">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500"></div>
        <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">TechCure</span>
      </div>

      <div className="flex items-center gap-8">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `text-sm font-medium transition-colors hover:text-blue-600 ${
                isActive ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-500 dark:text-zinc-400'
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700">
          Sign In
        </button>
        <button className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30">
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default TopNavbar;
