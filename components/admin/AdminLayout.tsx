"use client";

import { useState } from "react";

import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

interface AdminLayoutProps {
  children: React.ReactNode;
  title: string;
  description?: string;
}

export default function AdminLayout({
  children,
  title,
  description,
}: AdminLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F0E8]">

      {/* SIDEBAR */}
      <AdminSidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* MAIN CONTENT */}
      <div className="min-h-screen lg:ml-[260px]">

        {/* HEADER */}
        <AdminHeader
          title={title}
          description={description}
          onMenuClick={() => setMobileOpen(true)}
        />

        {/* PAGE CONTENT */}
        <main className="p-5 md:p-8">
          {children}
        </main>

      </div>

    </div>
  );
}