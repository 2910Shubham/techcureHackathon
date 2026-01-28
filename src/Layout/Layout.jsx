import React from 'react';
import { Outlet } from 'react-router-dom';
import TopNavbar from './TopNavbar';
import BottomNav from './BottomNav';

const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <TopNavbar />
      <main className="flex-1 pb-24 md:pb-0"> {/* Padding bottom for mobile nav */}
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};

export default Layout;
