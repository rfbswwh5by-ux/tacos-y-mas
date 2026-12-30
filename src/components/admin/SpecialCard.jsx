import { useState } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { db } from "@/lib/db-client";
import { Switch } from "@/components/ui/switch";

const input =
  "h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-agave focus:outline-none focus:ring-2 focus:ring-agave/20";
const label = "mb-1 block text-[0.55rem] font-bold uppercase tracking-[0.14em] text-muted-foreground";

export default function SpecialCard({ special, onSaved }) {
  const [form, setForm] = useState({
    day: special.day || "Tuesday",
    title: special.title || "",
    description: special.description || "",
    price_label: special.price_label || "",
    note: special.note || "",
    active: special.active !== false,
  });
  const [saving, setSaving] = useState(false);

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const save = async (overrides = {}) => {
    setSaving(true);
    try {
      await db.entities.DailySpecial.update(special.id, { ...form, ...overrides });
      toast.success(`${form.day} special saved`);
      onSaved?.();
    } catch (err) {
      toast.error("That didn't save.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className={`rounded-xl border p-4 transition-colors ${
        form.active ? "border-border/70 bg-card" : "border-border/50 bg-muted/40"
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="font-display text-base text-foreground">{form.day}</p>
        <div className="flex items-center gap-2">
          <span className="text-[0.5rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
            {form.active ? "Showing" : "Hidden"}
          </span>
          <Switch
            checked={form.active}
            onCheckedChange={(value) => {
              set("active", value);
              save({ active: value });
            }}
            aria-label={`Show ${form.day} special`}
          />
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={label} htmlFor={`title-${special.id}`}>
            Title
          </label>
          <input
            id={`title-${special.id}`}
            className={input}
            value={form.title}
            onChange={(event) => set("title", event.target.value)}
          />
        </div>
        <div>
          <label className={label} htmlFor={`price-${special.id}`}>
            Price shown
          </label>
          <input
            id={`price-${special.id}`}
            className={input}
            value={form.price_label}
            onChange={(event) => set("price_label", event.target.value)}
            placeholder="$9.50"
          />
        </div>
        <div>
          <label className={label} htmlFor={`note-${special.id}`}>
            Small note
          </label>
          <input
            id={`note-${special.id}`}
            className={input}
            value={form.note}
            onChange={(event) => set("note", event.target.value)}
            placeholder="Dinner plate $12.99"
          />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor={`desc-${special.id}`}>
            Description
          </label>
          <textarea
            id={`desc-${special.id}`}
            rows={2}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-agave focus:outline-none focus:ring-2 focus:ring-agave/20"
            value={form.description}
            onChange={(event) => set("description", event.target.value)}
          />
        </div>
      </div>

      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => save()}
          disabled={saving}
          className="btn btn-line !px-4 !py-2 !text-[0.55rem] text-foreground disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save"}
        </button>
      </div>
    </div>
  );
}