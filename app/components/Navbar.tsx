"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  User,
  LogOut,
  Palette,
  Info,
  Heart,
  Menu,
  X,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";

function NavbarContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { theme, setTheme } = useTheme();

  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || "",
  );

  const [user, setUser] = useState<{
    authenticated: boolean;
    user?: string;
  } | null>(null);

  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileThemeToggle, setMobileThemeToggle] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const themes = [
    { id: "default", name: "Classic Blue" },
    { id: "midnight", name: "Midnight Purple" },
    { id: "emerald", name: "Emerald Green" },
    { id: "rose", name: "Rose Gold" },
  ] as const;

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUser(data))
      .catch(() => setUser({ authenticated: false }));
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      const currentSearch = searchParams.get("search") || "";
      if (searchTerm === currentSearch) return;

      const params = new URLSearchParams(searchParams.toString());

      if (searchTerm) params.set("search", searchTerm);
      else params.delete("search");

      router.push(`/?${params.toString()}`);
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, searchParams, router]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams(searchParams.toString());

    if (searchTerm) params.set("search", searchTerm);
    else params.delete("search");

    router.push(`/?${params.toString()}`);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (isMenuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <nav className="fixed w-screen border-b border-neutral-800/80 bg-neutral-950/60 backdrop-blur-md z-[100]">
      {/* NAVBAR CONTAINER */}
      <div className="w-full mx-auto h-20 flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-2 group shrink-0"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center p-0.5 group-hover:scale-105 transition-transform brand-gradient">
            <div className="w-full h-full bg-neutral-950 rounded-[10px] flex items-center justify-center overflow-hidden">
              <img
                src="/logo.png"
                alt="Lion Logo"
                className="w-full h-full object-cover p-1.5 invert"
              />
            </div>
          </div>

          <span className="font-bold text-lg sm:text-2xl tracking-tight hidden sm:block">
            DabasDev Blogs
          </span>
        </Link>

        {/* Desktop Search */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-md relative group"
        >
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-neutral-500 group-focus-within:text-[var(--brand-primary)] transition-colors" />
          </div>

          <input
            type="text"
            placeholder="Search posts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-neutral-900/50 border border-neutral-800 rounded-2xl py-2.5 pl-11 pr-4 text-sm text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/20"
          />
        </form>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6 mr-2">
            <Link
              href="/about"
              className="text-sm font-medium text-neutral-400 hover:text-white flex items-center gap-2"
            >
              <Info className="w-4 h-4" /> About
            </Link>

            <Link
              href="/donate"
              className="text-sm font-medium text-neutral-400 hover:text-white flex items-center gap-2"
            >
              <Heart className="w-4 h-4 text-rose-500" /> Donate
            </Link>
          </div>

          {/* Theme Button */}
          <div className="relative">
            <button
              onClick={() => setIsThemeOpen(!isThemeOpen)}
              aria-label="Change theme"
              className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
            >
              <Palette className="w-5 h-5 text-[var(--brand-primary)]" />
            </button>

            {isThemeOpen && (
              <div className="absolute right-0 top-full mt-3 w-48 bg-neutral-900 border border-neutral-800 rounded-xl p-2 shadow-xl">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setTheme(t.id as any);
                      setIsThemeOpen(false);
                    }}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${
                      theme === t.id
                        ? "bg-white/10 text-white"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {user?.authenticated ? (
            <div
              className="relative hidden md:block"
              onMouseEnter={() => setProfileOpen(true)}
              onMouseLeave={() => setProfileOpen(false)}
            >
              <button className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white">
                <User className="w-5 h-5" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full pt-2 w-40">
                  <div className="bg-neutral-900 border border-neutral-800 rounded-xl shadow-xl py-2">
                    <Link
                      href="/admin"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-neutral-300 hover:bg-white/10 transition-all"
                    >
                      <User className="w-4 h-4" />
                      Dashboard
                    </Link>

                    <button
                      onClick={async () => {
                        await fetch("/api/auth/logout", { method: "POST" });
                        window.location.reload();
                      }}
                      className="flex w-full items-center gap-2 px-4 py-2 text-sm text-rose-400 hover:bg-white/10"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/admin/login"
              className="hidden md:block px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-sm"
            >
              Log In
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="md:hidden p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-neutral-800 bg-neutral-950/95 backdrop-blur-xl">
          <div className="px-5 py-6 space-y-6">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-4 top-3 w-4 h-4 text-neutral-500" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search posts..."
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white"
              />
            </form>

            {/* Links */}
            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3 text-neutral-300"
            >
              <Info className="w-5 h-5" /> About
            </Link>

            <Link
              href="/donate"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3 text-neutral-300"
            >
              <Heart className="w-5 h-5 text-rose-400" /> Donate
            </Link>

            {/* Admin Section */}
            <div className="border-t border-neutral-800 pt-4">
              {user?.authenticated ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src="/admin-avatar.png"
                      alt="Admin"
                      className="w-10 h-10 rounded-full border"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {user.user}
                      </p>
                      <p className="text-xs text-neutral-500">Administrator</p>
                    </div>
                  </div>

                  <Link
                    href="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 text-neutral-300"
                  >
                    <User className="w-5 h-5" /> Dashboard
                  </Link>

                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      fetch("/api/auth/logout", { method: "POST" }).then(() =>
                        window.location.reload(),
                      );
                    }}
                    className="flex items-center gap-3 text-rose-400"
                  >
                    <LogOut className="w-5 h-5" /> Log Out
                  </button>
                </div>
              ) : (
                <Link
                  href="/admin/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center w-full p-3 rounded-xl bg-white text-black font-semibold"
                >
                  Login to Dashboard
                </Link>
              )}
            </div>

            {/* Theme Toggle Mobile */}
            <div className="border-t border-neutral-800 pt-4">
              <div className="flex items-center justify-between pb-3">
                <p className="text-xs uppercase text-neutral-500 font-bold">
                  Interface Color
                </p>

                <button
                  onClick={() => setMobileThemeToggle(!mobileThemeToggle)}
                  className={`px-3 py-1 text-xs rounded-lg ${
                    mobileThemeToggle
                      ? "bg-[var(--brand-primary)] text-white"
                      : "bg-neutral-800 text-neutral-400"
                  }`}
                >
                  {mobileThemeToggle ? "ON" : "OFF"}
                </button>
              </div>

              {mobileThemeToggle && (
                <div className="grid grid-cols-2 gap-2">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setTheme(t.id);
                        setIsThemeOpen(false);
                      }}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${
                        theme === t.id
                          ? "bg-white/10 text-white"
                          : "text-neutral-400 hover:text-white"
                      }`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<div className="h-20 bg-neutral-900" />}>
      <NavbarContent />
    </Suspense>
  );
}
