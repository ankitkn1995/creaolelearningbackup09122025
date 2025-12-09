"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import React, { useState } from "react";

const LayoutComponent = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* ✅ Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <Link href="/" className="text-gray-900 hover:text-gray-700">
            <h1 className="text-2xl font-bold">🚀 Learning Next.js</h1>
          </Link>

          {/* ✅ Navigation */}
          <nav className="space-x-6 relative">
            <Link
              href="/next13"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Next.js 13
            </Link>
            <Link
              href="/next14"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Next.js 14
            </Link>
            <Link
              href="/next15"
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              Next.js 15
            </Link>

            {/* ✅ Dropdown Menu */}
            <Button
              variant="outline"
              onClick={() => setOpen(!open)}
              className="text-gray-700 border-gray-300 hover:bg-gray-100"
            >
              Common ▼
            </Button>

            {open && (
              <div className="absolute right-0 mt-2 w-60 bg-white border border-gray-200 shadow-lg rounded-lg z-50">
                <Link
                  href="/common/rendering"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
                  onClick={() => setOpen(false)}
                >
                  Rendering & Data Fetching (Next.js 12)
                </Link>
                <Link
                  href="/common/rendering-next13"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
                  onClick={() => setOpen(false)}
                >
                  Rendering & Data Fetching (Next.js 13+)
                </Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* ✅ Main Content */}
      <main className="flex-grow w-[100%] max-w-[1280px] mx-auto px-6 py-8">{children}</main>

      {/* ✅ Footer */}
      <footer className="bg-gray-50 border-t text-center py-6">
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} Learning Next.js | Explore Features &
          Rendering
        </p>
      </footer>
    </div>
  );
};

export default LayoutComponent;
