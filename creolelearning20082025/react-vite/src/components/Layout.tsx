    import React, { useState } from 'react';
import { Link, Outlet } from 'react-router';
import { Button } from './ui/button';
import { version } from 'react';
const Layout = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* ✅ Header */}
      <header className="bg-[#c9f300] text-white p-4 shadow-md">
        <div className="mx-auto flex justify-between items-center text-white">
          <Link to="/" className="text-white">
            <h1 className="text-xl font-bold">
              ⚛️ Learning React{' '}
              <span className="text-md font-normal">v{version}</span>
            </h1>
          </Link>

          {/* ✅ Navigation */}
          <nav className="space-x-4 relative">
            <Link to="/react18" className="hover:underline">
              React 18
            </Link>
            <Link to="/react19" className="hover:underline">
              React 19
            </Link>

            {/* ✅ Dropdown Menu */}
            <Button
              onClick={() => setOpen(!open)}
              className="hover:underline focus:outline-none cursor-pointer"
            >
              React ▼
            </Button>

            {open && (
              <div className="absolute right-0 mt-2 w-40 bg-white text-black shadow-lg rounded-md p-2 z-50">
                <Link
                  to="/react-common"
                  className="block px-3 py-2 rounded hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                  Common
                </Link>
                <Link
                  to="/hooks"
                  className="block px-3 py-2 rounded hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                  Hooks
                </Link>
                <Link
                  to="/react-hook-form"
                  className="block px-3 py-2 rounded hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                 React Hook Form
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* ✅ Main Content */}
      <main className="flex-grow container mx-auto p-6">
        <Outlet /> {/* Renders child routes */}
      </main>

      {/* ✅ Footer */}
      <footer className="bg-black text-white text-center py-4 text-gray-600 border-t">
        🚀 Built with React 18/19 | Learn, Explore & Practice
      </footer>
    </div>
  );
};

export default Layout;
