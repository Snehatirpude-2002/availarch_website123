"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import {
  LayoutDashboard,
  Mail,
  Star,
  CalendarDays,
  Settings,
  UserRound,
  ShieldCheck,
  Bell,
  LogOut,
  ChevronDown,
  X,
} from "lucide-react";

import { adminLogout } from "@/app/admin/adminAuth";

interface AdminSidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export default function AdminSidebar({
  mobileOpen,
  onClose,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [testimonialsOpen, setTestimonialsOpen] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  const isSettingsActive = pathname.startsWith("/admin/settings");

  const navItemClass = (active: boolean) =>
    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-all ${
      active
        ? "bg-[#5A473A] text-[#F5F0E8]"
        : "text-[#D5C8BB] hover:bg-[#514034] hover:text-white"
    }`;

  const handleLogout = () => {
    adminLogout();

    router.replace("/admin/login");
  };

  return (
    <>
      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-[260px]
          flex-col bg-[#44352B] text-[#F5F0E8]
          transition-transform duration-300
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >

        {/* BRAND */}
        <div className="flex h-[82px] items-center justify-between border-b border-white/10 px-6">

          <Link
            href="/admin/dashboard"
            onClick={onClose}
            className="flex items-center gap-3"
          >

            <div className="flex h-9 w-9 items-center justify-center border border-[#C89F9C]">
              <span className="font-heading text-xl text-[#C89F9C]">
                A
              </span>
            </div>

            <div>

              <h1 className="font-heading text-xl tracking-[0.18em]">
                AVAILARCH
              </h1>

              <p className="text-[9px] tracking-[0.25em] text-[#BBA99A]">
                ADMIN PANEL
              </p>

            </div>

          </Link>

          <button
            onClick={onClose}
            className="lg:hidden"
          >
            <X size={20} />
          </button>

        </div>

        {/* NAVIGATION */}
        <div className="flex-1 overflow-y-auto px-4 py-6">

          {/* DASHBOARD */}
          <Link
            href="/admin/dashboard"
            onClick={onClose}
            className={navItemClass(isActive("/admin/dashboard"))}
          >
            <LayoutDashboard size={18} />

            <span>Dashboard</span>
          </Link>

          {/* CLIENT MANAGEMENT */}
          <div className="mb-3 mt-8 px-3">

            <p className="text-[10px] font-medium tracking-[0.16em] text-[#A99A8C]">
              CLIENT MANAGEMENT
            </p>

          </div>

          {/* ENQUIRIES */}
          <Link
            href="/admin/enquiries"
            onClick={onClose}
            className={navItemClass(isActive("/admin/enquiries"))}
          >
            <Mail size={18} />

            <span>Send Enquiries</span>
          </Link>

          {/* TESTIMONIALS */}
          <button
            onClick={() => setTestimonialsOpen(!testimonialsOpen)}
            className={navItemClass(
              pathname.startsWith("/admin/testimonials")
            )}
          >

            <Star size={18} />

            <span className="flex-1 text-left">
              Testimonials
            </span>

            <ChevronDown
              size={16}
              className={`transition-transform ${
                testimonialsOpen ? "rotate-180" : ""
              }`}
            />

          </button>

          {/* REVIEW SUBMENU */}
          {testimonialsOpen && (

            <div className="ml-9 mt-1 border-l border-white/10 pl-3">

              <Link
                href="/admin/testimonials"
                onClick={onClose}
                className={`block rounded-lg px-3 py-2.5 text-sm transition ${
                  isActive("/admin/testimonials")
                    ? "bg-[#5A473A] text-white"
                    : "text-[#C6B8AA] hover:text-white"
                }`}
              >
                Reviews
              </Link>

            </div>

          )}

          {/* CONSULTATIONS */}
          <Link
            href="/admin/consultations"
            onClick={onClose}
            className={`mt-1 ${navItemClass(
              isActive("/admin/consultations")
            )}`}
          >
            <CalendarDays size={18} />

            <span>Book Consultation</span>
          </Link>

          {/* ACCOUNT */}
          <div className="mb-3 mt-8 px-3">

            <p className="text-[10px] font-medium tracking-[0.16em] text-[#A99A8C]">
              ACCOUNT
            </p>

          </div>

          {/* SETTINGS */}
          <button
            onClick={() => setSettingsOpen(!settingsOpen)}
            className={navItemClass(isSettingsActive)}
          >

            <Settings size={18} />

            <span className="flex-1 text-left">
              Settings
            </span>

            <ChevronDown
              size={16}
              className={`transition-transform ${
                settingsOpen ? "rotate-180" : ""
              }`}
            />

          </button>

          {/* SETTINGS SUBMENU */}
          {settingsOpen && (

            <div className="ml-9 mt-1 border-l border-white/10 pl-3">

              <Link
                href="/admin/settings/profile"
                onClick={onClose}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#C6B8AA] transition hover:text-white"
              >
                <UserRound size={15} />

                Profile
              </Link>

              <Link
                href="/admin/settings/security"
                onClick={onClose}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#C6B8AA] transition hover:text-white"
              >
                <ShieldCheck size={15} />

                Security
              </Link>

              <Link
                href="/admin/settings/notifications"
                onClick={onClose}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#C6B8AA] transition hover:text-white"
              >
                <Bell size={15} />

                Notifications
              </Link>

            </div>

          )}

        </div>

        {/* ADMIN ACCOUNT */}
        <div className="border-t border-white/10 p-4">

          <div className="flex items-center gap-3 rounded-lg p-2">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C89F9C] text-[#44352B]">
              <UserRound size={19} />
            </div>

            <div className="min-w-0 flex-1">

              <p className="truncate text-sm font-medium">
                Admin Account
              </p>

              <p className="text-xs text-[#BBA99A]">
                Administrator
              </p>

            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              className="text-[#BBA99A] transition hover:text-white"
            >
              <LogOut size={18} />
            </button>

          </div>

        </div>

      </aside>
    </>
  );
}