import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Loader2, Plus } from "lucide-react";
import { toast } from "sonner";
import { db } from "@/lib/db-client";
import AdminHeader from "@/components/admin/AdminHeader";
import PhotoTile from "@/components/admin/PhotoTile";

export const Route = createFileRoute("/_authed/admin/photos")({ component: AdminPhotos });

function AdminPhotos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);

  const load = async () => {
    const res = await db.entities.GalleryPhoto.list({ sort: "sort_order", limit: 60 });
    setPhotos(Array.isArray(res) ? res : res.items || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const addPhoto = async (event) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      for (const file of files) {
        const { file_url } = await db.integrations.Core.UploadPublicFile({ file });
        await db.entities.GalleryPhoto.create({
          image_url: file_url,
          title: "",
          category: "food",
          sort_order: photos.length,
        });
      }
      await load();
      toast.success(files.length > 1 ? "Photos added" : "Photo added");
    } catch (err) {
      toast.error("That photo didn't upload.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <AdminHeader
        title="Photos"
        description="The gallery on the home page. Replace the placeholder photos with real ones whenever you have them."
        action={
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="btn btn-solid !py-2.5 !text-[0.6rem] disabled:opacity-60"
          >
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            Add photos
          </button>
        }
      />

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={addPhoto}
        aria-label="Upload gallery photos"
      />

      {loading ? (
        <p className="py-10 text-center text-sm text-muted-foreground">Loading photos…</p>
      ) : photos.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border py-14 text-center">
          <p className="text-sm text-muted-foreground">No photos yet. Add a few from the truck.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((photo) => (
            <PhotoTile
              key={photo.id}
              photo={photo}
              onSaved={load}
              onDeleted={(id) => setPhotos((prev) => prev.filter((item) => item.id !== id))}
            />
          ))}
        </div>
      )}
    </div>
  );
}