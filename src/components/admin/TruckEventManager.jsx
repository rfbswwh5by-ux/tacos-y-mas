import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CalendarDays, Pencil, Plus, Trash2 } from "lucide-react";
import { db } from "@/lib/db-client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

const input =
  "h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-agave focus:outline-none focus:ring-2 focus:ring-agave/20";
const label = "mb-1.5 block text-[0.58rem] font-bold uppercase tracking-[0.14em] text-muted-foreground";

const BLANK = {
  date: "",
  title: "",
  location: "",
  address: "",
  start_time: "",
  end_time: "",
  notes: "",
  published: true,
};

function formatDate(value) {
  if (!value) return "No date";
  const date = new Date(`${value}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function TruckEventManager() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const res = await db.entities.TruckEvent.list({ sort: "date", limit: 100 });
    setEvents(Array.isArray(res) ? res : res.items || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const openNew = () => {
    setEditing(null);
    setForm(BLANK);
    setOpen(true);
  };

  const openEdit = (event) => {
    setEditing(event);
    setForm({
      date: event.date || "",
      title: event.title || "",
      location: event.location || "",
      address: event.address || "",
      start_time: event.start_time || "",
      end_time: event.end_time || "",
      notes: event.notes || "",
      published: event.published !== false,
    });
    setOpen(true);
  };

  const save = async () => {
    if (!form.date || !form.title.trim()) {
      toast.error("Add a date and a title.");
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form, title: form.title.trim() };
      if (editing) {
        await db.entities.TruckEvent.update(editing.id, payload);
      } else {
        await db.entities.TruckEvent.create(payload);
      }
      await load();
      toast.success("Schedule saved");
      setOpen(false);
    } catch (err) {
      toast.error("That didn't save.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (event) => {
    if (!window.confirm(`Delete "${event.title}"?`)) return;
    try {
      await db.entities.TruckEvent.delete(event.id);
      setEvents((prev) => prev.filter((item) => item.id !== event.id));
      toast.success("Removed");
    } catch (err) {
      toast.error("That didn't delete.");
    }
  };

  const togglePublished = async (event, value) => {
    setEvents((prev) =>
      prev.map((item) => (item.id === event.id ? { ...item, published: value } : item)),
    );
    try {
      await db.entities.TruckEvent.update(event.id, { published: value });
    } catch (err) {
      toast.error("That didn't save.");
      load();
    }
  };

  return (
    <>
      <div className="mb-4 flex justify-end">
        <button type="button" onClick={openNew} className="btn btn-solid !py-2.5 !text-[0.6rem]">
          <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add stop
        </button>
      </div>

      {loading ? (
        <p className="py-10 text-center text-sm text-muted-foreground">Loading schedule…</p>
      ) : events.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border py-14 text-center">
          <CalendarDays className="mx-auto h-6 w-6 text-muted-foreground" aria-hidden="true" />
          <p className="mt-3 text-sm text-muted-foreground">
            No stops yet. Add one and it shows on the catering page.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {events.map((event) => (
            <div
              key={event.id}
              className={`flex items-start gap-3 rounded-xl border p-3 ${
                event.published === false
                  ? "border-border/50 bg-muted/40"
                  : "border-border/70 bg-card"
              }`}
            >
              <div className="min-w-0 flex-1">
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-chile">
                  {formatDate(event.date)}
                  {event.start_time ? ` · ${event.start_time}` : ""}
                  {event.end_time ? `–${event.end_time}` : ""}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">{event.title}</p>
                {event.location && (
                  <p className="text-xs text-muted-foreground">
                    {event.location}
                    {event.address ? ` · ${event.address}` : ""}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <div className="flex flex-col items-center gap-1 px-1">
                  <Switch
                    checked={event.published !== false}
                    onCheckedChange={(value) => togglePublished(event, value)}
                    aria-label={`Show ${event.title}`}
                  />
                  <span className="text-[0.45rem] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                    Live
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openEdit(event)}
                  aria-label={`Edit ${event.title}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-ink-soft hover:text-foreground"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(event)}
                  aria-label={`Delete ${event.title}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:border-destructive hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90svh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit stop" : "Add a stop"}</DialogTitle>
            <DialogDescription className="sr-only">
              Where and when the food truck will be parked.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="te-date">
                Date
              </label>
              <input
                id="te-date"
                type="date"
                className={input}
                value={form.date}
                onChange={(event) => setForm((prev) => ({ ...prev, date: event.target.value }))}
              />
            </div>
            <div>
              <label className={label} htmlFor="te-title">
                Event name
              </label>
              <input
                id="te-title"
                className={input}
                value={form.title}
                onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
                placeholder="Downtown block party"
              />
            </div>
            <div>
              <label className={label} htmlFor="te-start">
                Start time
              </label>
              <input
                id="te-start"
                type="time"
                className={input}
                value={form.start_time}
                onChange={(event) => setForm((prev) => ({ ...prev, start_time: event.target.value }))}
              />
            </div>
            <div>
              <label className={label} htmlFor="te-end">
                End time
              </label>
              <input
                id="te-end"
                type="time"
                className={input}
                value={form.end_time}
                onChange={(event) => setForm((prev) => ({ ...prev, end_time: event.target.value }))}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="te-location">
                Location name
              </label>
              <input
                id="te-location"
                className={input}
                value={form.location}
                onChange={(event) => setForm((prev) => ({ ...prev, location: event.target.value }))}
                placeholder="Flat Branch Park"
              />
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="te-address">
                Address (for directions)
              </label>
              <input
                id="te-address"
                className={input}
                value={form.address}
                onChange={(event) => setForm((prev) => ({ ...prev, address: event.target.value }))}
                placeholder="101 S 4th St, Columbia, MO"
              />
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="te-notes">
                Notes
              </label>
              <input
                id="te-notes"
                className={input}
                value={form.notes}
                onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
                placeholder="Cash and card · while it lasts"
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 sm:col-span-2">
              <span className="text-xs font-semibold text-foreground">Show on the website</span>
              <Switch
                checked={form.published}
                onCheckedChange={(value) => setForm((prev) => ({ ...prev, published: value }))}
                aria-label="Show on the website"
              />
            </div>
          </div>

          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn btn-line !py-2.5 !text-[0.6rem] text-muted-foreground"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="btn btn-solid !py-2.5 !text-[0.6rem] disabled:opacity-50"
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}