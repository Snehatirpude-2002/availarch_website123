"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";

import { adminLogin } from "../adminAuth";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    // TEMPORARY FRONTEND LOGIN
    // Replace with backend authentication later.

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      setLoading(false);
      return;
    }

    // Temporary demonstration credentials.
    // Any non-empty email and password will work.

    adminLogin();

    router.push("/admin/dashboard");

    router.refresh();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F0E8] px-5 py-10">

      <div className="grid w-full max-w-[1050px] overflow-hidden rounded-2xl bg-white shadow-[0_20px_80px_rgba(68,53,43,0.10)] md:grid-cols-2">

        {/* LEFT PANEL */}
        <div className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-[#44352B] p-12 text-[#F5F0E8] md:flex">

          <div className="absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full border border-white/10" />

          <div className="absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full border border-white/10" />

          {/* BRAND */}
          <div className="relative z-10">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center border border-[#C89F9C]">
                <span className="font-heading text-3xl text-[#C89F9C]">
                  A
                </span>
              </div>

              <div>
                <h1 className="font-heading text-2xl tracking-[0.2em]">
                  AVAILARCH
                </h1>

                <p className="text-[10px] tracking-[0.3em] text-[#BBA99A]">
                  INTERIOR DESIGN STUDIO
                </p>
              </div>

            </div>

            <div className="mt-20 max-w-sm">

              <p className="mb-4 text-xs tracking-[0.25em] text-[#C89F9C]">
                ADMINISTRATIVE PORTAL
              </p>

              <h2 className="font-heading text-5xl leading-tight">
                Design.
                <br />
                Manage.
                <br />
                Create.
              </h2>

              <p className="mt-6 text-sm leading-7 text-[#D5C8BB]">
                Manage enquiries, consultations and client
                experiences through your dedicated
                AvailArch workspace.
              </p>

            </div>

          </div>

          {/* FOOTER */}
          <div className="relative z-10">

            <div className="mb-4 h-px w-16 bg-[#C89F9C]" />

            <p className="text-xs text-[#BBA99A]">
              © 2026 AvailArch. All rights reserved.
            </p>

          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="flex min-h-[650px] items-center justify-center px-7 py-12 md:px-14">

          <div className="w-full max-w-[380px]">

            {/* MOBILE BRAND */}
            <div className="mb-10 text-center md:hidden">

              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-[#C89F9C] bg-[#44352B]">
                <span className="font-heading text-3xl text-[#C89F9C]">
                  A
                </span>
              </div>

              <h1 className="font-heading text-2xl tracking-[0.2em] text-[#44352B]">
                AVAILARCH
              </h1>

              <p className="mt-1 text-[10px] tracking-[0.3em] text-[#8C8178]">
                ADMIN PORTAL
              </p>

            </div>

            {/* HEADING */}
            <div className="mb-8">

              <p className="mb-3 text-xs tracking-[0.2em] text-[#B36A5E]">
                WELCOME BACK
              </p>

              <h2 className="font-heading text-4xl text-[#44352B]">
                Admin Login
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#8C8178]">
                Sign in to access your AvailArch
                administration workspace.
              </p>

            </div>

            {/* LOGIN FORM */}
            <form onSubmit={handleLogin} className="space-y-5">

              {/* EMAIL */}
              <div>

                <label className="mb-2 block text-sm font-medium text-[#44352B]">
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A99A8C]"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@availarch.com"
                    className="h-12 w-full rounded-lg border border-[#E7DED4] bg-[#FCFAF7] pl-12 pr-4 text-sm outline-none transition focus:border-[#B36A5E] focus:ring-2 focus:ring-[#B36A5E]/10"
                  />

                </div>

              </div>

              {/* PASSWORD */}
              <div>

                <label className="mb-2 block text-sm font-medium text-[#44352B]">
                  Password
                </label>

                <div className="relative">

                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A99A8C]"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-12 w-full rounded-lg border border-[#E7DED4] bg-[#FCFAF7] pl-12 pr-12 text-sm outline-none transition focus:border-[#B36A5E] focus:ring-2 focus:ring-[#B36A5E]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8178]"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* REMEMBER */}
              <div className="flex items-center justify-between">

                <label className="flex items-center gap-2 text-xs text-[#8C8178]">

                  <input
                    type="checkbox"
                    className="accent-[#44352B]"
                  />

                  Remember me

                </label>

                <button
                  type="button"
                  className="text-xs font-medium text-[#B36A5E] hover:underline"
                >
                  Forgot password?
                </button>

              </div>

              {/* ERROR */}
              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="flex h-12 w-full items-center justify-center rounded-lg bg-[#44352B] text-sm font-medium text-white transition hover:bg-[#5A473A] disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>

            </form>

            {/* FOOTER */}
            <div className="mt-8 border-t border-[#E7DED4] pt-6 text-center">

              <Link
                href="/"
                className="text-xs text-[#8C8178] transition hover:text-[#44352B]"
              >
                ← Back to Website
              </Link>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}