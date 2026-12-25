"use client";

import { Suspense, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  PhoneCall,
  Plus,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { signOutAction } from "@/features/auth/actions";
import { cn } from "@/lib/utils";

export type DashboardRole = "student" | "admin";

export type DashboardUser = {
  name?: string | null;
  email?: string | null;
  role?: string | null;
  matricNumber?: string | null;
} | null;

interface DashboardShellProps {
  role: DashboardRole;
  user: DashboardUser;
  children: ReactNode;
}

type NavItemDef = {
  href: string;
  label: string;
  icon: LucideIcon;
  match?: (path: string) => boolean;
};

const STUDENT_NAV_ITEMS: NavItemDef[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    match: (path) => path === "/dashboard" || (path.startsWith("/report/") && path !== "/report/new"),
  },
  {
    href: "/report/new",
    label: "Report an Incident",
    icon: Plus,
    match: (path) => path === "/report/new",
  },
  {
    href: "/emergency",
    label: "Emergency Directory",
    icon: PhoneCall,
    match: (path) => path === "/emergency",
  },
  {
    href: "/",
    label: "Campus Home",
    icon: Home,
    match: (path) => path === "/",
  },
];

const ADMIN_NAV_ITEMS: NavItemDef[] = [
  {
    href: "/admin",
    label: "Overview",
    icon: LayoutDashboard,
    match: (path) => path === "/admin",
  },
  {
    href: "/admin/reports",
    label: "Manage Reports",
    icon: ClipboardList,
    match: (path) => path.startsWith("/admin/reports"),
  },
  {
    href: "/emergency",
    label: "Emergency Guide",
    icon: PhoneCall,
    match: (path) => path === "/emergency",
  },
  {
    href: "/",
    label: "Campus Home",
    icon: Home,
    match: (path) => path === "/",
  },
];

export function DashboardShell({ role, user, children }: DashboardShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle escape key to close mobile menu
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }
    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isAdmin = role === "admin";
  const navItems = isAdmin ? ADMIN_NAV_ITEMS : STUDENT_NAV_ITEMS;

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : isAdmin
      ? "AD"
      : "ST";

  const displayName = user?.name || (isAdmin ? "Administrator" : "Student");

  // Time-based greeting from the client clock; "Welcome" on the server so
  // hydration matches, then the real greeting after mount.
  const greeting = useSyncExternalStore(
    () => () => {},
    () => {
      const hour = new Date().getHours();
      return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    },
    () => "Welcome",
  );

  return (
    <div
      className={cn(
        "min-h-screen bg-[#F4F7FC] text-[#16233F] antialiased flex flex-col lg:flex-row font-sans",
        isAdmin && "selection:bg-amber-100 selection:text-amber-900"
      )}
    >
      {/* ========================================================
          MOBILE TOPBAR (< lg)
         ======================================================== */}
      <header
        className={cn(
          "lg:hidden sticky top-0 z-40 flex h-16 items-center justify-between px-4 border-b transition-colors",
          isAdmin
            ? "bg-[#0E1626] border-[#D4AF37]/40 text-white"
            : "bg-[#0B2A66] border-blue-900/40 text-white"
        )}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-white/10 active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-white"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 p-1">
              <Image
                src="/logo.png"
                alt="Soro Crest"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-extrabold tracking-tight text-white text-lg">
                Soro
              </span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                  isAdmin
                    ? "bg-[#D4AF37]/20 text-[#FFD36E] border border-[#D4AF37]/40"
                    : "bg-white/15 text-blue-100"
                )}
              >
                {isAdmin ? "Staff" : "Portal"}
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="tel:08162214241"
            aria-label="Call emergency hotline"
            className="flex items-center gap-1.5 rounded-full bg-red-500/20 px-2.5 py-1 text-xs font-bold text-red-200 border border-red-400/30"
          >
            <PhoneCall className="h-3 w-3 text-red-300 animate-pulse" />
            <span className="hidden sm:inline">Fire Hotline</span>
          </a>

          <div
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold",
              isAdmin
                ? "bg-[#0B2A66] text-white ring-2 ring-[#D4AF37]"
                : "bg-[#F2B632] text-[#16233F]"
            )}
            title={displayName}
          >
            {initials}
          </div>
        </div>
      </header>

      {/* ========================================================
          MOBILE DRAWER SLIDE-OVER (< lg)
         ======================================================== */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Scrim / Backdrop */}
          <div
            className="fixed inset-0 bg-[#0B2A66]/70 backdrop-blur-xs transition-opacity animate-in fade-in"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Content */}
          <aside
            aria-label="Mobile Navigation"
            className={cn(
              "fixed inset-y-0 left-0 w-72 max-w-[85vw] flex flex-col justify-between p-6 shadow-2xl transition-transform animate-in slide-in-from-left duration-200",
              isAdmin ? "bg-[#0E1626] text-white" : "bg-[#0B2A66] text-white"
            )}
          >
            <div className="flex flex-col gap-6">
              {/* Drawer Brand & Close */}
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  className="flex items-center gap-2.5"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white p-1">
                    <Image
                      src="/logo.png"
                      alt="Soro Logo"
                      width={30}
                      height={30}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <span className="font-extrabold tracking-tight text-white text-xl">
                      Soro
                    </span>
                    <span className="block text-[10px] font-medium text-blue-200/80 uppercase tracking-wider">
                      OAU Campus Safety
                    </span>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation"
                  className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Role badge */}
              <div
                className={cn(
                  "w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider",
                  isAdmin
                    ? "bg-[#D4AF37]/20 text-[#FFD36E] border border-[#D4AF37]/30"
                    : "bg-white/10 text-blue-100"
                )}
              >
                {isAdmin ? "Staff Console" : "Student Portal"}
              </div>

              {/* Navigation Links with Suspense */}
              <nav className="flex flex-col gap-1.5" aria-label="Mobile nav links">
                <NavLinksWrapper
                  items={navItems}
                  isAdmin={isAdmin}
                  onItemClick={() => setMobileMenuOpen(false)}
                />
              </nav>
            </div>

            {/* Drawer Footer & Logout */}
            <div className="flex flex-col gap-4 border-t border-white/10 pt-4">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                    isAdmin
                      ? "bg-[#0B2A66] text-white ring-2 ring-[#D4AF37]"
                      : "bg-[#F2B632] text-[#16233F]"
                  )}
                >
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-white">
                    {displayName}
                  </p>
                  <p className="truncate text-xs text-blue-200/70">
                    {user?.email || "Campus user"}
                  </p>
                </div>
              </div>

              {user ? (
                <form action={signOutAction} className="w-full">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Sign Out
                  </button>
                </form>
              ) : (
                <Link
                  href="/login"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                >
                  <User className="h-4 w-4" aria-hidden="true" />
                  Sign In
                </Link>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* ========================================================
          DESKTOP PERSISTENT SIDEBAR (>= lg)
         ======================================================== */}
      <aside
        aria-label="Sidebar navigation"
        className={cn(
          "hidden lg:flex w-64 shrink-0 flex-col justify-between sticky top-0 h-screen p-6 text-white z-30 transition-colors",
          isAdmin
            ? "bg-[#0E1626] border-r border-[#D4AF37]/20"
            : "bg-[#0B2A66] border-r border-blue-900/50"
        )}
      >
        <div className="flex flex-col gap-6">
          {/* Brand Header */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 shadow-md group-hover:scale-105 transition-transform">
              <Image
                src="/logo.png"
                alt="Soro Emblem"
                width={32}
                height={32}
                className="object-contain"
                priority
              />
            </div>
            <div>
              <span className="font-extrabold tracking-tight text-white text-xl">
                Soro
              </span>
              <span className="block text-[11px] font-medium text-blue-200/80 tracking-wide">
                Campus Safety
              </span>
            </div>
          </Link>

          {/* Role Pill */}
          <div
            className={cn(
              "w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider",
              isAdmin
                ? "bg-[#D4AF37]/20 text-[#FFD36E] border border-[#D4AF37]/30"
                : "bg-white/10 text-blue-100"
            )}
          >
            {isAdmin ? "Staff Console" : "Student Portal"}
          </div>

          {/* Navigation Items with Suspense */}
          <nav className="flex flex-col gap-1.5" aria-label="Desktop sidebar nav">
            <NavLinksWrapper items={navItems} isAdmin={isAdmin} />
          </nav>
        </div>

        {/* Desktop Sidebar Footer */}
        <div className="flex flex-col gap-4 border-t border-white/10 pt-4">
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold",
                isAdmin
                  ? "bg-[#0B2A66] text-white ring-2 ring-[#D4AF37]"
                  : "bg-[#F2B632] text-[#16233F]"
              )}
            >
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-white">
                {displayName}
              </p>
              <p className="truncate text-[11px] text-blue-200/60">
                {user?.email || "Verified account"}
              </p>
            </div>
          </div>

          {user ? (
            <form action={signOutAction} className="w-full">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-white/90 hover:bg-white/15 hover:text-white transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign Out
              </button>
            </form>
          ) : (
            <Link
              href="/login"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors"
            >
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              Sign In
            </Link>
          )}
        </div>
      </aside>

      {/* ========================================================
          MAIN CONTENT AREA & TOPBAR
         ======================================================== */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Accent Strip for Admin (FixOAU styling) */}
        {isAdmin && <div className="h-1 bg-[#D4AF37] w-full" />}

        {/* Desktop Topbar */}
        <header className="hidden lg:flex items-center justify-between px-8 pt-8 pb-4">
          <div className="flex flex-col gap-0.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-[#0B2A66]">
              {greeting}, {user?.name?.split(" ")[0] || (isAdmin ? "Admin" : "Student")}!
            </h1>
            <p className="text-xs text-[#5B6885]">
              {isAdmin
                ? "Here is what is happening with campus maintenance and safety reports."
                : "Welcome back! Here is an overview of your campus safety reports."}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick emergency call pill */}
            <a
              href="tel:08162214241"
              aria-label="Call fire service 08162214241"
              className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50/80 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100/90 transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5 text-red-600 animate-pulse" aria-hidden="true" />
              <span>Fire: 08162214241</span>
            </a>

            {/* Primary Action Button */}
            {!isAdmin ? (
              <Link
                href="/report/new"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1A56C8] hover:bg-[#0F3D96] px-4 py-2 text-xs font-bold text-white shadow-xs transition-transform active:translate-y-0.5"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Report an incident</span>
              </Link>
            ) : (
              <Link
                href="/admin/reports"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B2A66] hover:bg-[#071D49] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors"
              >
                <ClipboardList className="h-4 w-4" aria-hidden="true" />
                <span>View all reports</span>
              </Link>
            )}

            {/* Profile Avatar Badge */}
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full text-xs font-extrabold shadow-xs",
                isAdmin
                  ? "bg-[#0B2A66] text-white ring-2 ring-[#D4AF37]"
                  : "bg-[#F2B632] text-[#16233F]"
              )}
              title={displayName}
            >
              {initials}
            </div>
          </div>
        </header>

        {/* Page Children Container */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

// Nav link wrapper with Suspense for Next.js 16 Partial Prerendering
function NavLinksWrapper({
  items,
  isAdmin,
  onItemClick,
}: {
  items: NavItemDef[];
  isAdmin: boolean;
  onItemClick?: () => void;
}) {
  return (
    <Suspense
      fallback={
        <NavLinksList
          items={items}
          isAdmin={isAdmin}
          currentPathname={null}
          onItemClick={onItemClick}
        />
      }
    >
      <NavLinksActive
        items={items}
        isAdmin={isAdmin}
        onItemClick={onItemClick}
      />
    </Suspense>
  );
}

function NavLinksActive({
  items,
  isAdmin,
  onItemClick,
}: {
  items: NavItemDef[];
  isAdmin: boolean;
  onItemClick?: () => void;
}) {
  const pathname = usePathname();
  return (
    <NavLinksList
      items={items}
      isAdmin={isAdmin}
      currentPathname={pathname}
      onItemClick={onItemClick}
    />
  );
}

function NavLinksList({
  items,
  isAdmin,
  currentPathname,
  onItemClick,
}: {
  items: NavItemDef[];
  isAdmin: boolean;
  currentPathname: string | null;
  onItemClick?: () => void;
}) {
  return (
    <>
      {items.map((item) => {
        const Icon = item.icon;
        const isActive =
          currentPathname !== null &&
          (item.match
            ? item.match(currentPathname)
            : currentPathname === item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onItemClick}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all duration-150",
              isActive
                ? isAdmin
                  ? "bg-[#D4AF37]/15 text-[#FFD36E] border-l-4 border-[#D4AF37] font-bold shadow-xs"
                  : "bg-[#1A56C8] text-white font-bold shadow-xs"
                : "text-blue-100/75 hover:bg-white/10 hover:text-white"
            )}
          >
            <Icon
              className={cn(
                "h-4 w-4 shrink-0",
                isActive ? "text-white" : "text-blue-200/70"
              )}
              aria-hidden="true"
            />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </>
  );
}
