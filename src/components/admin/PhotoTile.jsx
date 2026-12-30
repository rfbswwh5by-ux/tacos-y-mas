import { useRef, useState } from "react";
import { toast } from "sonner";
import { Loader2, Trash2, Upload } from "lucide-react";
import { db } from "@/lib/db-client";
import { Image } from "@/components/ui/image";

const input =
  "h-9 w-full rounded-lg border border-border bg-background px-2.5 text-xs text-foreground focus:border-agave focus:outline-none focus:ring-2 focus:ring-agave/20";

const CATEGORIES = [
  { value: "food", label: "Food" },
  { value: "interior", label: "Dining room" },
  { value: "truck", label: "Food truck" },
  { value: "team", label: "Team" },
];

export default function PhotoTile({ photo, onSaved, onDeleted }) {
  const inputRef = useRef(null);
  const [title, setTitle] = useState(photo.title || "");
  const [category, setCategory] = useState(photo.category || "food");
  const [uploading, setUploading] = useState(false);

  const patch = async (payload) => {
    try {
      await db.entities.GalleryPhoto.update(photo.id, payload);
      onSaved?.();
    } catch (err) {
      toast.error("That didn't save.");
    }
  };

  const replaceImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await db.integrations.Core.UploadPublicFile({ file });
      await db.entities.GalleryPhoto.update(photo.id, { image_url: file_url });
      onSaved?.();
      toast.success("Photo replaced");
    } catch (err) {
      toast.error("That photo didn't upload.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const remove = async () => {
    if (!window.confirm("Remove this photo from the gallery?")) return;
    try {
      await db.entities.GalleryPhoto.delete(photo.id);
      onDeleted?.(photo.id);
      toast.success("Photo removed");
    } catch (err) {
      toast.error("That didn't delete.");
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-border/70 bg-card">
      <div className="relative aspect-square">
        <Image
          src={photo.image_url}
          alt={photo.title || "Gallery photo"}
          className="h-full w-full object-cover"
          fittingType="fill"
        />
        <div className="absolute right-2 top-2 flex gap-1.5">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            aria-label="Replace photo"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink/80 text-cream backdrop-blur-sm disabled:opacity-60"
          >
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={remove}
            aria-label="Delete photo"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink/80 text-cream backdrop-blur-sm"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="space-y-1.5 p-2.5">
        <input
          className={input}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onBlur={() => patch({ title })}
          placeholder="Caption"
          aria-label="Photo caption"
        />
        <select
          className={input}
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            patch({ category: event.target.value });
          }}
          aria-label="Photo category"
        >
          {CATEGORIES.map((entry) => (
            <option key={entry.value} value={entry.value}>
              {entry.label}
            </option>
          ))}
        </select>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={replaceImage}
        aria-label="Replace photo file"
      />
    </div>
  );
}