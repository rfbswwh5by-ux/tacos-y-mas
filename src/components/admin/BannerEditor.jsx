import { useEffect, useState } from "react";
import { toast } from "sonner";
import { db } from "@/lib/db-client";
import { Switch } from "@/components/ui/switch";

const input =
  "h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-agave focus:outline-none focus:ring-2 focus:ring-agave/20";
const label = "mb-1.5 block text-[0.58rem] font-bold uppercase tracking-[0.14em] text-muted-foreground";

export default function BannerEditor() {
  const [recordId, setRecordId] = useState(null);
  const [form, setForm] = useState({ banner_active: false, banner_text: "", banner_link: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      const res = await db.entities.SiteSetting.list({ limit: 1 });
      const record = (Array.isArray(res) ? res : res.items || [])[0];
      if (!active) return;
      if (record) {
        setRecordId(record.id);
        setForm({
          banner_active: Boolean(record.banner_active),
          banner_text: record.banner_text || "",
          banner_link: record.banner_link || "",
        });
      }
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      if (recordId) {
        await db.entities.SiteSetting.update(recordId, form);
      } else {
        const created = await db.entities.SiteSetting.create(form);
        setRecordId(created?.id);
      }
      toast.success("Banner saved");
    } catch (err) {
      toast.error("That didn't save.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card-soft p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg text-foreground">Home page banner</h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            A one-line announcement at the very top of every page. Use it for holiday hours or a
            special event.
          </p>
        </div>
        <Switch
          checked={form.banner_active}
          onCheckedChange={(value) => setForm((prev) => ({ ...prev, banner_active: value }))}
          aria-label="Show banner"
          disabled={loading}
        />
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <label className={label} htmlFor="banner-text">
            Banner text
          </label>
          <input
            id="banner-text"
            className={input}
            value={form.banner_text}
            onChange={(event) => setForm((prev) => ({ ...prev, banner_text: event.target.value }))}
            placeholder="Closed Christmas Day · Back Tuesday at 11"
            disabled={loading}
          />
        </div>
        <div>
          <label className={label} htmlFor="banner-link">
            Link (optional)
          </label>
          <input
            id="banner-link"
            className={input}
            value={form.banner_link}
            onChange={(event) => setForm((prev) => ({ ...prev, banner_link: event.target.value }))}
            placeholder="/catering"
            disabled={loading}
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={save}
          disabled={saving || loading}
          className="btn btn-solid !py-2.5 !text-[0.6rem] disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save banner"}
        </button>
      </div>
    </div>
  );
}