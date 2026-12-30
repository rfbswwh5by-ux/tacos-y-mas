import { Link, useLocation } from "@tanstack/react-router";
import {
  CalendarDays,
  Clock,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { useAdmin } from "@/lib/AdminContext";

const LINKS = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/admin/menu", label: "Menu", icon: UtensilsCrossed },
  { to: "/admin/specials", label: "Specials & banner", icon: Sparkles },
  { to: "/admin/hours", label: "Hours & closures", icon: Clock },
  { to: "/admin/truck", label: "Food truck", icon: Truck },
  { to: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  { to: "/admin/photos", label: "Photos", icon: ImageIcon },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminNav() {
  const { pathname } = useLocation();
  const { logout: signOut } = useAdmin();

  const isActive = (link) =>
    link.exact ? pathname === link.to : pathname.startsWith(link.to);

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-border bg-card lg:block">
        <div className="sticky top-0 flex h-svh flex-col p-4">
          <div className="px-2 py-4">
            <p className="eyebrow text-[0.55rem] text-muted-foreground">Tacos Y Mas</p>
            <p className="mt-1 font-display text-xl text-foreground">Owner panel</p>
          </div>

          <nav className="mt-2 flex-1 space-y-1" aria-label="Admin">
            {LINKS.map((link) => {
              const active = isActive(link);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-ink text-cream"
                      : "text-ink-soft hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <link.icon className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="space-y-1 border-t border-border pt-3">
            <Link
              to="/"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-soft transition-colors hover:bg-muted hover:text-foreground"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              View website
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-soft transition-colors hover:bg-muted hover:text-foreground"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      </aside>

      <div className="sticky top-0 z-30 border-b border-border bg-cream/95 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <p className="font-display text-lg text-foreground">Owner panel</p>
          <button
            type="button"
            onClick={signOut}
            className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-muted-foreground"
          >
            Sign out
          </button>
        </div>
        <nav className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-2.5" aria-label="Admin">
          {LINKS.map((link) => {
            const active = isActive(link);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.1em] transition-colors ${
                  active ? "bg-ink text-cream" : "text-ink-soft hover:bg-muted"
                }`}
              >
                <link.icon className="h-3.5 w-3.5" aria-hidden="true" />
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}