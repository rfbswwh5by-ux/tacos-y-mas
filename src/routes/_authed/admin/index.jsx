import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  Inbox,
  Sparkles,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { db } from "@/lib/db-client";
import AdminHeader from "@/components/admin/AdminHeader";

export const Route = createFileRoute("/_authed/admin/")({ component: AdminOverview });

const QUICK_LINKS = [
  {
    to: "/admin/menu",
    label: "Edit the menu",
    body: "Prices, descriptions, meat options, sold out items.",
    icon: UtensilsCrossed,
  },
  {
    to: "/admin/specials",
    label: "Daily specials",
    body: "Update the week's deals and the home page banner.",
    icon: Sparkles,
  },
  {
    to: "/admin/hours",
    label: "Hours & closures",
    body: "Regular hours and holiday closures.",
    icon: Clock,
  },
  {
    to: "/admin/truck",
    label: "Food truck schedule",
    body: "Where the truck is parked next.",
    icon: Truck,
  },
  {
    to: "/admin/inquiries",
    label: "Catering inquiries",
    body: "Quote requests from the website.",
    icon: Inbox,
  },
];

function AdminOverview() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      const [menuCount, soldOut, newInquiries, truckEvents] = await Promise.all([
        db.entities.MenuItem.count(),
        db.entities.MenuItem.count({ sold_out: true }),
        db.entities.CateringInquiry.count({ status: "new" }),
        db.entities.TruckEvent.count(),
      ]);
      if (active) setStats({ menuCount, soldOut, newInquiries, truckEvents });
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { label: "Menu items", value: stats?.menuCount, note: "Live on the site" },
    { label: "Marked sold out", value: stats?.soldOut, note: "Hidden as unavailable" },
    { label: "New inquiries", value: stats?.newInquiries, note: "Waiting on a reply" },
    { label: "Truck stops", value: stats?.truckEvents, note: "On the schedule" },
  ];

  return (
    <div>
      <AdminHeader
        title="Overview"
        description="Everything on the website is edited from here. Changes go live as soon as you save."
        action={
          <Link to="/" className="btn btn-line !py-2.5 !text-[0.6rem] text-foreground">
            View site <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="card-soft p-4">
            <p className="text-[0.55rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {card.label}
            </p>
            <p className="mt-2 font-display text-3xl text-foreground">
              {stats === null ? "—" : card.value ?? 0}
            </p>
            <p className="mt-1 text-[0.65rem] text-muted-foreground">{card.note}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 mb-4 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-muted-foreground">
        Jump to
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {QUICK_LINKS.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="group flex items-start gap-3 rounded-xl border border-border/70 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-border"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-chile">
              <link.icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-foreground">{link.label}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                {link.body}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}