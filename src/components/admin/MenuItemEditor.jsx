import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import ImageUploadField from "./ImageUploadField";
import { MENU_CATEGORIES, TAG_META } from "@/lib/menuCategories";

const input =
  "h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:border-agave focus:outline-none focus:ring-2 focus:ring-agave/20";
const label = "mb-1.5 block text-[0.58rem] font-bold uppercase tracking-[0.14em] text-muted-foreground";

const BLANK = {
  name: "",
  category: "tacos",
  price: "",
  price_label: "",
  description: "",
  note: "",
  tags: [],
  meat_options: [],
  photo_url: "",
  sold_out: false,
  hidden: false,
};

export default function MenuItemEditor({ open, onOpenChange, item, defaultCategory, onSave }) {
  const [form, setForm] = useState(BLANK);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (item) {
      setForm({
        name: item.name || "",
        category: item.category || defaultCategory || "tacos",
        price: item.price ?? "",
        price_label: item.price_label || "",
        description: item.description || "",
        note: item.note || "",
        tags: item.tags || [],
        meat_options: (item.meat_options || []).map((option) => ({
          name: option.name || "",
          price: option.price ?? "",
        })),
        photo_url: item.photo_url || "",
        sold_out: Boolean(item.sold_out),
        hidden: Boolean(item.hidden),
      });
    } else {
      setForm({ ...BLANK, category: defaultCategory || "tacos" });
    }
  }, [open, item, defaultCategory]);

  const set = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const toggleTag = (tag) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((value) => value !== tag)
        : [...prev.tags, tag],
    }));
  };

  const updateOption = (index, field, value) => {
    setForm((prev) => {
      const next = [...prev.meat_options];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, meat_options: next };
    });
  };

  const addOption = () =>
    setForm((prev) => ({ ...prev, meat_options: [...prev.meat_options, { name: "", price: "" }] }));

  const removeOption = (index) =>
    setForm((prev) => ({
      ...prev,
      meat_options: prev.meat_options.filter((_, i) => i !== index),
    }));

  const handleSave = async () => {
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      await onSave({
        name: form.name.trim(),
        category: form.category,
        price: form.price === "" ? undefined : Number(form.price),
        price_label: form.price_label.trim(),
        description: form.description.trim(),
        note: form.note.trim(),
        tags: form.tags,
        meat_options: form.meat_options
          .filter((option) => option.name.trim())
          .map((option) => ({
            name: option.name.trim(),
            price: option.price === "" ? 0 : Number(option.price),
          })),
        photo_url: form.photo_url,
        sold_out: form.sold_out,
        hidden: form.hidden,
      });
      onOpenChange(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{item ? "Edit item" : "New menu item"}</DialogTitle>
          <DialogDescription className="sr-only">
            Change the details for this menu item and save.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={label} htmlFor="mi-name">
              Name
            </label>
            <input
              id="mi-name"
              className={input}
              value={form.name}
              onChange={(event) => set("name", event.target.value)}
            />
          </div>

          <div>
            <label className={label} htmlFor="mi-category">
              Category
            </label>
            <select
              id="mi-category"
              className={input}
              value={form.category}
              onChange={(event) => set("category", event.target.value)}
            >
              {MENU_CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={label} htmlFor="mi-price">
              Price (leave empty if it has meat options)
            </label>
            <input
              id="mi-price"
              type="number"
              step="0.01"
              min="0"
              className={input}
              value={form.price}
              onChange={(event) => set("price", event.target.value)}
              placeholder="14.50"
            />
          </div>

          <div className="sm:col-span-2">
            <label className={label} htmlFor="mi-price-label">
              Price label override (optional)
            </label>
            <input
              id="mi-price-label"
              className={input}
              value={form.price_label}
              onChange={(event) => set("price_label", event.target.value)}
              placeholder="$2 tacos"
            />
          </div>

          <div className="sm:col-span-2">
            <label className={label} htmlFor="mi-description">
              Description
            </label>
            <textarea
              id="mi-description"
              rows={3}
              className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-agave focus:outline-none focus:ring-2 focus:ring-agave/20"
              value={form.description}
              onChange={(event) => set("description", event.target.value)}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={label} htmlFor="mi-note">
              Small note (optional)
            </label>
            <input
              id="mi-note"
              className={input}
              value={form.note}
              onChange={(event) => set("note", event.target.value)}
              placeholder="Dine-in only · until 2:30 PM"
            />
          </div>

          <div className="sm:col-span-2">
            <p className={label}>Tags</p>
            <div className="flex flex-wrap gap-2">
              {Object.entries(TAG_META).map(([key, meta]) => {
                const active = form.tags.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleTag(key)}
                    className={`rounded-full border px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.1em] transition-colors ${
                      active
                        ? "border-chile bg-chile text-white"
                        : "border-border text-muted-foreground hover:border-foreground/30"
                    }`}
                  >
                    {meta.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sm:col-span-2">
            <div className="flex items-center justify-between">
              <p className={label}>Meat / size options</p>
              <button
                type="button"
                onClick={addOption}
                className="inline-flex items-center gap-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-chile"
              >
                <Plus className="h-3 w-3" aria-hidden="true" /> Add option
              </button>
            </div>
            {form.meat_options.length === 0 ? (
              <p className="rounded-lg border border-dashed border-border px-3 py-4 text-center text-xs text-muted-foreground">
                No options. Add one if the guest picks a meat or size.
              </p>
            ) : (
              <div className="space-y-2">
                {form.meat_options.map((option, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      className={input}
                      value={option.name}
                      onChange={(event) => updateOption(index, "name", event.target.value)}
                      placeholder="Asada"
                      aria-label={`Option ${index + 1} name`}
                    />
                    <input
                      className={`${input} w-28`}
                      type="number"
                      step="0.01"
                      min="0"
                      value={option.price}
                      onChange={(event) => updateOption(index, "price", event.target.value)}
                      placeholder="15.50"
                      aria-label={`Option ${index + 1} price`}
                    />
                    <button
                      type="button"
                      onClick={() => removeOption(index)}
                      aria-label={`Remove option ${index + 1}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground hover:border-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="sm:col-span-2">
            <ImageUploadField
              value={form.photo_url}
              onChange={(url) => set("photo_url", url)}
              label="Photo (optional)"
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
            <span className="text-xs font-semibold text-foreground">Sold out</span>
            <Switch
              checked={form.sold_out}
              onCheckedChange={(value) => set("sold_out", value)}
              aria-label="Sold out"
            />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5">
            <span className="text-xs font-semibold text-foreground">Hidden from menu</span>
            <Switch
              checked={form.hidden}
              onCheckedChange={(value) => set("hidden", value)}
              aria-label="Hidden from menu"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="btn btn-line !py-2.5 !text-[0.6rem] text-muted-foreground"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || !form.name.trim()}
            className="btn btn-solid !py-2.5 !text-[0.6rem] disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save item"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}