import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Archive, Check, Mail, Phone, Trash2 } from "lucide-react";
import { db } from "@/lib/db-client";
import { EVENT_TYPES } from "@/lib/menuCategories";

const FILTERS = [
  { id: "new", label: "New" },
  { id: "contacted", label: "Contacted" },
  { id: "archived", label: "Archived" },
  { id: "all", label: "All" },
];

function typeLabel(value) {
  return EVENT_TYPES.find((type) => type.value === value)?.label || "Event";
}

function formatDate(value) {
  if (!value) return "No date given";
  const date = new Date(`${value}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function InquiryManager() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("new");

  const load = async () => {
    const res = await db.entities.CateringInquiry.list({ sort: "-created_date", limit: 200 });
    setInquiries(Array.isArray(res) ? res : res.items || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const counts = useMemo(
    () => ({
      new: inquiries.filter((item) => (item.status || "new") === "new").length,
      contacted: inquiries.filter((item) => item.status === "contacted").length,
      archived: inquiries.filter((item) => item.status === "archived").length,
      all: inquiries.length,
    }),
    [inquiries],
  );

  const visible = useMemo(
    () =>
      filter === "all"
        ? inquiries
        : inquiries.filter((item) => (item.status || "new") === filter),
    [inquiries, filter],
  );

  const setStatus = async (inquiry, status) => {
    setInquiries((prev) =>
      prev.map((item) => (item.id === inquiry.id ? { ...item, status } : item)),
    );
    try {
      await db.entities.CateringInquiry.update(inquiry.id, { status });
      toast.success(status === "contacted" ? "Marked as contacted" : "Archived");
    } catch (err) {
      toast.error("That didn't save.");
      load();
    }
  };

  const remove = async (inquiry) => {
    if (!window.confirm(`Delete the inquiry from ${inquiry.name}?`)) return;
    try {
      await db.entities.CateringInquiry.delete(inquiry.id);
      setInquiries((prev) => prev.filter((item) => item.id !== inquiry.id));
      toast.success("Inquiry deleted");
    } catch (err) {
      toast.error("That didn't delete.");
    }
  };

  return (
    <>
      <div className="no-scrollbar mb-4 flex gap-1 overflow-x-auto pb-1">
        {FILTERS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => setFilter(entry.id)}
            className={`shrink-0 rounded-full px-3 py-2 text-[0.6rem] font-bold uppercase tracking-[0.1em] transition-colors ${
              filter === entry.id
                ? "bg-ink text-cream"
                : "border border-border text-ink-soft hover:bg-muted"
            }`}
          >
            {entry.label} <span className="opacity-50">{counts[entry.id]}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <p className="py-10 text-center text-sm text-muted-foreground">Loading inquiries…</p>
      ) : visible.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border py-14 text-center">
          <p className="text-sm text-muted-foreground">
            {filter === "new" ? "No new requests. You're all caught up." : "Nothing here yet."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((inquiry) => (
            <article key={inquiry.id} className="rounded-xl border border-border/70 bg-card p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-foreground">{inquiry.name}</p>
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-chile">
                    {typeLabel(inquiry.event_type)}
                    {inquiry.event_date ? ` · ${formatDate(inquiry.event_date)}` : ""}
                    {inquiry.guest_count ? ` · ${inquiry.guest_count} guests` : ""}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[0.5rem] font-bold uppercase tracking-[0.12em] ${
                    (inquiry.status || "new") === "new"
                      ? "bg-chile/10 text-chile"
                      : inquiry.status === "contacted"
                        ? "bg-agave/10 text-agave"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {inquiry.status || "new"}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={`tel:${String(inquiry.phone || "").replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[0.7rem] text-ink-soft hover:border-agave hover:text-agave"
                >
                  <Phone className="h-3 w-3" aria-hidden="true" /> {inquiry.phone}
                </a>
                {inquiry.email && (
                  <a
                    href={`mailto:${inquiry.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-[0.7rem] text-ink-soft hover:border-agave hover:text-agave"
                  >
                    <Mail className="h-3 w-3" aria-hidden="true" /> {inquiry.email}
                  </a>
                )}
              </div>

              {inquiry.location && (
                <p className="mt-3 text-xs text-muted-foreground">
                  <span className="font-semibold text-ink-soft">Location:</span> {inquiry.location}
                </p>
              )}
              {inquiry.notes && (
                <p className="mt-1.5 rounded-lg bg-muted/60 px-3 py-2 text-xs leading-relaxed text-ink-soft">
                  {inquiry.notes}
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-2 border-t border-border/60 pt-3">
                {inquiry.status !== "contacted" && (
                  <button
                    type="button"
                    onClick={() => setStatus(inquiry, "contacted")}
                    className="btn btn-line !px-3 !py-2 !text-[0.55rem] text-agave"
                  >
                    <Check className="h-3 w-3" aria-hidden="true" /> Mark contacted
                  </button>
                )}
                {inquiry.status !== "archived" && (
                  <button
                    type="button"
                    onClick={() => setStatus(inquiry, "archived")}
                    className="btn btn-line !px-3 !py-2 !text-[0.55rem] text-muted-foreground"
                  >
                    <Archive className="h-3 w-3" aria-hidden="true" /> Archive
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(inquiry)}
                  className="btn btn-line ml-auto !px-3 !py-2 !text-[0.55rem] text-muted-foreground hover:!text-destructive"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" /> Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}