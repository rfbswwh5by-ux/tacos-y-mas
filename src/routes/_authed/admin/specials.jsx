import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import AdminHeader from "@/components/admin/AdminHeader";
import SpecialCard from "@/components/admin/SpecialCard";
import BannerEditor from "@/components/admin/BannerEditor";
import { useEntityList } from "@/components/admin/useEntityList";
import { db } from "@/lib/db-client";

export const Route = createFileRoute("/_authed/admin/specials")({ component: AdminSpecials });

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function AdminSpecials() {
  const { items, loading, reload } = useEntityList("DailySpecial", {
    sort: "sort_order",
    limit: 30,
  });
  const [adding, setAdding] = useState(false);

  async function addSpecial() {
    setAdding(true);
    try {
      const usedDays = new Set(items.map((s) => s.day));
      const nextDay = DAYS.find((d) => !usedDays.has(d)) || "Sunday";
      await db.entities.DailySpecial.create({
        day: nextDay,
        title: "New Special",
        description: "",
        price_label: "",
        note: "",
        active: true,
        sort_order: items.length + 1,
      });
      toast.success("Special added.");
      reload();
    } catch {
      toast.error("Could not add special.");
    } finally {
      setAdding(false);
    }
  }

  return (
    <div>
      <AdminHeader
        title="Specials & banner"
        description="The daily deals that show on the home page and at the top of the menu. Turn one off and it disappears from the site."
      />

      <BannerEditor />

      <div className="mb-3 mt-9 flex items-center justify-between gap-3">
        <h2 className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          Daily specials
        </h2>
        <button
          type="button"
          onClick={addSpecial}
          disabled={adding}
          className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-cream transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Add special
        </button>
      </div>

      {loading ? (
        <p className="py-10 text-center text-sm text-muted-foreground">Loading specials…</p>
      ) : items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
          No specials yet. Click &ldquo;Add special&rdquo; to create one.
        </p>
      ) : (
        <div className="grid gap-3 lg:grid-cols-2">
          {items.map((special) => (
            <SpecialCard key={special.id} special={special} onSaved={reload} />
          ))}
        </div>
      )}
    </div>
  );
}
