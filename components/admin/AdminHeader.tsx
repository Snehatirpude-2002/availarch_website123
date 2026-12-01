"use client";

import { Menu, Bell } from "lucide-react";

interface AdminHeaderProps {
  title: string;
  description?: string;
  onMenuClick: () => void;
}

export default function AdminHeader({
  title,
  description,
  onMenuClick,
}: AdminHeaderProps) {
  return (
    <header className="flex h-[76px] items-center justify-between border-b border-[#E7DED4] bg-white px-5 md:px-8">

      {/* LEFT */}
      <div className="flex items-center gap-4">

        <button
          onClick={onMenuClick}
          className="text-[#44352B] lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>

          <h1 className="font-heading text-2xl text-[#3D3533]">
            {title}
          </h1>

          {description && (
            <p className="mt-1 text-xs text-[#8C8178]">
              {description}
            </p>
          )}

        </div>

      </div>

      {/* RIGHT */}
      <button
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E7DED4] text-[#44352B] transition hover:bg-[#F5F0E8]"
      >

        <Bell size={18} />

        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#B36A5E]" />

      </button>

    </header>
  );
}