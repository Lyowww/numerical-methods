"use client";

import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="mx-auto flex w-full max-w-7xl flex-1">
        <div className="lg:hidden fixed bottom-5 right-5 z-40">
          <Button
            size="icon"
            className="rounded-full shadow-lg shadow-primary/20 h-12 w-12"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <Sidebar
          className={`fixed inset-y-0 left-0 z-40 w-72 transform transition-transform duration-200 ease-out lg:relative lg:translate-x-0 lg:w-64 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">{children}</main>
      </div>
    </div>
  );
}
