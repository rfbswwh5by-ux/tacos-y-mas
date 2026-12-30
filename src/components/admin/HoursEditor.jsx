import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { db } from "@/lib/db-client";
import { Switch } from "@/components/ui/switch";
import { DAY_NAMES, sortHours } from "@/lib/hours";

const input =
  "h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-agave focus:outline-none focus:ring-2 focus:ring-agave/20";

export default function HoursEditor() {
  const [rows, setRows] = useState([]);
  const [closures, setClosures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newClosure, setNewClosure] = useState({ date: "", label: "", note: "" });

  useEffect(() => {
    let active = true;
    async function load() {
      const [hoursRes, closureRes] = await Promise.all([
        db.entities.Hours.list({ limit: 20 }),
        db.entities.Closure.list({ sort: "date", limit: 100 }),
      ]);
      if (!active) return;
      const hours = Array.isArray(hoursRes) ? hoursRes : hoursRes.items || [];
      const closureItems = Array.isArray(closureRes) ? closureRes : closureRes.items || [];
      setRows(
        sortHours(
          DAY_NAMES.map((day) => {
            const existing = hours.find((row) => row.day === day);
            return (
              existing || {
                day,
                is_closed: day === "Monday",
                open_time: "11:00",
                close_time: "20:00",
              }
            );
          }),
        ),
      );
      setClosures(closureItems);
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const setRow = (day, field, value) => {
    setRows((prev) => prev.map((row) => (row.day === day ? { ...row, [field]: value } : row)));
  };

  const saveHours = async () => {
    setSaving(true);
    try {
      await Promise.all(
        rows.map((row, index) => {
          const payload = {
            day: row.day,
            is_closed: Boolean(row.is_closed),
            open_time: row.open_time || "11:00",
            close_time: row.close_time || "20:00",
            sort_order: index,
          };
          return row.id
            ? db.entities.Hours.update(row.id, payload)
            : db.entities.Hours.create(payload);
        }),
      );
      const refreshed = await db.entities.Hours.list({ limit: 20 });
      const list = Array.isArray(refreshed) ? refreshed : refreshed.items || [];
      setRows(sortHours(list));
      toast.success("Hours saved");
    } catch (err) {
      toast.error("Hours didn't save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const addClosure = async () => {
    if (!newClosure.date || !newClosure.label.trim()) {
      toast.error("Add a date and a reason.");
      return;
    }
    try {
      const created = await db.entities.Closure.create({
        date: newClosure.date,
        label: newClosure.label.trim(),
        note: newClosure.note.trim(),
      });
      setClosures((prev) => [...prev, created].sort((a, b) => a.date.localeCompare(b.date)));
      setNewClosure({ date: "", label: "", note: "" });
      toast.success("Closure added");
    } catch (err) {
      toast.error("That didn't save.");
    }
  };

  const removeClosure = async (id) => {
    try {
      await db.entities.Closure.delete(id);
      setClosures((prev) => prev.filter((item) => item.id !== id));
      toast.success("Closure removed");
    } catch (err) {
      toast.error("That didn't delete.");
    }
  };

  if (loading) return <p className="py-10 text-center text-sm text-muted-foreground">Loading hours…</p>;

  return (
    <div className="space-y-8">
      <div className="card-soft p-5">
        <h2 className="text-lg text-foreground">Regular hours</h2>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          These drive the open/closed badge on the site.
        </p>

        <div className="mt-4 space-y-2">
          {rows.map((row) => (
            <div
              key={row.day}
              className="flex flex-wrap items-center gap-2 rounded-lg border border-border/70 px-3 py-2.5"
            >
              <span className="w-24 shrink-0 text-sm font-semibold text-foreground">{row.day}</span>
              <input
                type="time"
                className={`${input} w-28`}
                value={row.open_time || ""}
                onChange={(event) => setRow(row.day, "open_time", event.target.value)}
                disabled={row.is_closed}
                aria-label={`${row.day} opening time`}
              />
              <span className="text-xs text-muted-foreground">to</span>
              <input
                type="time"
                className={`${input} w-28`}
                value={row.close_time || ""}
                onChange={(event) => setRow(row.day, "close_time", event.target.value)}
                disabled={row.is_closed}
                aria-label={`${row.day} closing time`}
              />
              <div className="ml-auto flex items-center gap-2">
                <span className="text-[0.5rem] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                  Closed
                </span>
                <Switch
                  checked={Boolean(row.is_closed)}
                  onCheckedChange={(value) => setRow(row.day, "is_closed", value)}
                  aria-label={`${row.day} closed`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={saveHours}
            disabled={saving}
            className="btn btn-solid !py-2.5 !text-[0.6rem] disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save hours"}
          </button>
        </div>
      </div>

      <div className="card-soft p-5">
        <h2 className="text-lg text-foreground">Holiday closures</h2>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Add dates you&rsquo;re closed so the owner and the site stay in sync.
        </p>

        <div className="mt-4 flex flex-wrap items-end gap-2">
          <div className="w-40">
            <label className="mb-1 block text-[0.55rem] font-bold uppercase tracking-[0.14em] text-muted-foreground" htmlFor="closure-date">
              Date
            </label>
            <input
              id="closure-date"
              type="date"
              className={input}
              value={newClosure.date}
              onChange={(event) => setNewClosure((prev) => ({ ...prev, date: event.target.value }))}
            />
          </div>
          <div className="min-w-[10rem] flex-1">
            <label className="mb-1 block text-[0.55rem] font-bold uppercase tracking-[0.14em] text-muted-foreground" htmlFor="closure-label">
              Reason
            </label>
            <input
              id="closure-label"
              className={input}
              value={newClosure.label}
              onChange={(event) => setNewClosure((prev) => ({ ...prev, label: event.target.value }))}
              placeholder="Christmas Day"
            />
          </div>
          <button
            type="button"
            onClick={addClosure}
            className="btn btn-line !px-4 !py-2.5 !text-[0.6rem] text-foreground"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add
          </button>
        </div>

        {closures.length > 0 && (
          <ul className="mt-4 divide-y divide-border/60">
            {closures.map((closure) => (
              <li key={closure.id} className="flex items-center justify-between gap-3 py-2.5">
                <div>
                  <p className="text-sm font-semibold text-foreground">{closure.label}</p>
                  <p className="text-xs text-muted-foreground">{closure.date}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeClosure(closure.id)}
                  aria-label={`Remove ${closure.label}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:border-destructive hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}