import { useEffect, useRef, useState } from "react";
import { ImageIcon, Loader2, Save, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { db } from "@/lib/db-client";
import { Image } from "@/components/ui/image";

const ACCEPTED = ["image/png", "image/jpeg", "image/svg+xml", "image/webp"];
const MAX_BYTES = 5 * 1024 * 1024;

export default function BrandingEditor() {
  const inputRef = useRef(null);
  const [record, setRecord] = useState(null);
  const [logo, setLogo] = useState("");
  const [savedLogo, setSavedLogo] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      const result = await db.entities.SiteSetting.list({ limit: 1 });
      const list = Array.isArray(result) ? result : result?.items || [];
      if (!alive) return;
      const current = list[0] || null;
      setRecord(current);
      setLogo(current?.logo_url || "");
      setSavedLogo(current?.logo_url || "");
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ACCEPTED.includes(file.type)) {
      toast.error("Use a PNG, JPG, SVG or WebP file.");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }
    if (file.size > MAX_BYTES) {
      toast.error("That file is over 5 MB. Try a smaller one.");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    setUploading(true);
    try {
      const { file_url } = await db.integrations.Core.UploadPublicFile({ file });
      setLogo(file_url);
      toast.success("Logo uploaded. Save to publish it.");
    } catch {
      toast.error("That logo didn't upload. Try again.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const save = async () => {
    setSaving(true);
    try {
      if (record?.id) {
        await db.entities.SiteSetting.update(record.id, { logo_url: logo });
      } else {
        const created = await db.entities.SiteSetting.create({ logo_url: logo });
        setRecord(created);
      }
      setSavedLogo(logo);
      toast.success("Branding saved");
    } catch {
      toast.error("That didn't save. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const dirty = logo !== savedLogo;

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="h-5 w-5 animate-spin text-chile" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="card-soft p-5 sm:p-6">
      <h2 className="text-lg text-foreground">Branding</h2>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
        Upload your logo and it appears in the header, the mobile menu, the footer, the printable
        menu and the browser tab icon. A PNG or SVG with a transparent background works best.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-cream p-4">
          <p className="text-[0.55rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            On light
          </p>
          <div className="mt-3 flex h-20 items-center">
            {logo ? (
              <Image
                src={logo}
                alt="Logo preview"
                fittingType="fit"
                className="h-14 w-full max-w-[12rem]"
              />
            ) : (
              <span className="font-display text-2xl text-foreground">Tacos Y Mas</span>
            )}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-ink p-4">
          <p className="text-[0.55rem] font-bold uppercase tracking-[0.14em] text-cream/60">
            On dark
          </p>
          <div className="mt-3 flex h-20 items-center">
            {logo ? (
              <Image
                src={logo}
                alt=""
                fittingType="fit"
                className="h-14 w-full max-w-[12rem]"
              />
            ) : (
              <span className="font-display text-2xl text-cream">Tacos Y Mas</span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="btn btn-line !px-4 !py-2.5 !text-[0.6rem] text-foreground disabled:opacity-50"
        >
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : logo ? (
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {logo ? "Replace logo" : "Upload logo"}
        </button>

        {logo && (
          <button
            type="button"
            onClick={() => setLogo("")}
            className="btn btn-line !px-4 !py-2.5 !text-[0.6rem] text-muted-foreground"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Remove
          </button>
        )}

        <button
          type="button"
          onClick={save}
          disabled={!dirty || saving}
          className="btn btn-solid !px-4 !py-2.5 !text-[0.6rem] disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          Save branding
        </button>
      </div>

      <p className="mt-3 text-[0.68rem] leading-relaxed text-muted-foreground">
        PNG, JPG, SVG or WebP, up to 5 MB. Files are stored publicly — anyone with the link can open
        them.
      </p>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/svg+xml,image/webp"
        onChange={handleFile}
        className="hidden"
        aria-label="Upload logo"
      />
    </div>
  );
}