import { useEffect, useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { db } from "@/lib/db-client";
import { mergeSiteSettings } from "@/data/site";
import ImageUploadField from "@/components/admin/ImageUploadField";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-chile focus:outline-none";
const labelClass = "mb-1 block text-xs font-medium text-foreground";

export default function SiteTextEditor() {
  const [recordId, setRecordId] = useState(null);
  const [form, setForm] = useState(mergeSiteSettings(null));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await db.entities.SiteSetting.list({ limit: 1 });
        const row = res?.items?.[0] || null;
        if (active) {
          setRecordId(row?.id || null);
          setForm(mergeSiteSettings(row));
        }
      } catch {
        toast.error("Could not load site settings.");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  async function save(event) {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        tagline: form.tagline,
        phone: form.phone,
        address_line1: form.address_line1,
        address_city: form.address_city,
        landmark: form.landmark,
        directions_url: form.directions_url,
        map_embed_url: form.map_embed_url,
        opened: form.opened,
        facebook_url: form.facebook_url,
        instagram_url: form.instagram_url,
        yelp_url: form.yelp_url,
        notification_email: form.notification_email,
        hero_badge: form.hero_badge,
        hero_heading: form.hero_heading,
        hero_body: form.hero_body,
        hero_image_url: form.hero_image_url,
        story_eyebrow: form.story_eyebrow,
        story_heading: form.story_heading,
        story_body_1: form.story_body_1,
        story_body_2: form.story_body_2,
        story_image_url: form.story_image_url,
        catering_banner_heading: form.catering_banner_heading,
        catering_banner_body: form.catering_banner_body,
        catering_banner_image_url: form.catering_banner_image_url,
        about_heading: form.about_heading,
        about_intro: form.about_intro,
        about_story_1: form.about_story_1,
        about_story_2: form.about_story_2,
        catering_heading: form.catering_heading,
        catering_intro: form.catering_intro,
        footer_blurb: form.footer_blurb,
        trust_items: form.trust_items,
        reviews: form.reviews,
      };
      if (recordId) {
        await db.entities.SiteSetting.update(recordId, payload);
      } else {
        const created = await db.entities.SiteSetting.create(payload);
        setRecordId(created?.id || null);
      }
      toast.success("Website text & details saved.");
    } catch (err) {
      toast.error(err?.message || "Could not save website settings.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="py-6 text-sm text-muted-foreground">Loading website settings…</p>;
  }

  return (
    <form onSubmit={save} className="space-y-4">
      <section className="card-soft p-5 sm:p-6">
        <h2 className="font-display text-xl text-foreground">Business info &amp; contact</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Shown in the header, footer, visit section, print menu, and Call to Order buttons.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="site-name">Restaurant name</label>
            <input id="site-name" className={inputClass} value={form.name} onChange={(e) => set("name", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="site-tagline">Tagline</label>
            <input id="site-tagline" className={inputClass} value={form.tagline} onChange={(e) => set("tagline", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="site-phone">Phone number</label>
            <input id="site-phone" className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="site-opened">Opened / since</label>
            <input id="site-opened" className={inputClass} value={form.opened} onChange={(e) => set("opened", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="site-addr1">Street address</label>
            <input id="site-addr1" className={inputClass} value={form.address_line1} onChange={(e) => set("address_line1", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="site-city">City, State ZIP</label>
            <input id="site-city" className={inputClass} value={form.address_city} onChange={(e) => set("address_city", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="site-landmark">Landmark / directions note</label>
            <input id="site-landmark" className={inputClass} value={form.landmark} onChange={(e) => set("landmark", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="site-notify-email">Catering notification email (optional)</label>
            <input
              id="site-notify-email"
              type="email"
              placeholder="owner@example.com"
              className={inputClass}
              value={form.notification_email || ""}
              onChange={(e) => set("notification_email", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="site-directions">Google Maps directions URL</label>
            <input id="site-directions" className={inputClass} value={form.directions_url} onChange={(e) => set("directions_url", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="site-fb">Facebook URL</label>
            <input id="site-fb" className={inputClass} value={form.facebook_url || ""} onChange={(e) => set("facebook_url", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="site-ig">Instagram URL</label>
            <input id="site-ig" className={inputClass} value={form.instagram_url || ""} onChange={(e) => set("instagram_url", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="site-yelp">Yelp URL</label>
            <input id="site-yelp" className={inputClass} value={form.yelp_url || ""} onChange={(e) => set("yelp_url", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="site-footer">Footer blurb</label>
            <textarea id="site-footer" rows={2} className={inputClass} value={form.footer_blurb} onChange={(e) => set("footer_blurb", e.target.value)} />
          </div>
        </div>
      </section>

      <section className="card-soft p-5 sm:p-6">
        <h2 className="font-display text-xl text-foreground">Home page copy &amp; photos</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="hero-badge">Hero badge</label>
            <input id="hero-badge" className={inputClass} value={form.hero_badge} onChange={(e) => set("hero_badge", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="hero-heading">Hero heading</label>
            <input id="hero-heading" className={inputClass} value={form.hero_heading} onChange={(e) => set("hero_heading", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="hero-body">Hero description</label>
            <textarea id="hero-body" rows={2} className={inputClass} value={form.hero_body} onChange={(e) => set("hero_body", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <ImageUploadField label="Hero background photo" value={form.hero_image_url} onChange={(url) => set("hero_image_url", url)} />
          </div>

          <div>
            <label className={labelClass} htmlFor="story-eyebrow">Story eyebrow</label>
            <input id="story-eyebrow" className={inputClass} value={form.story_eyebrow} onChange={(e) => set("story_eyebrow", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="story-heading">Story heading</label>
            <input id="story-heading" className={inputClass} value={form.story_heading} onChange={(e) => set("story_heading", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="story-b1">Story paragraph 1</label>
            <textarea id="story-b1" rows={3} className={inputClass} value={form.story_body_1} onChange={(e) => set("story_body_1", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="story-b2">Story paragraph 2</label>
            <textarea id="story-b2" rows={3} className={inputClass} value={form.story_body_2} onChange={(e) => set("story_body_2", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <ImageUploadField label="Story section photo" value={form.story_image_url} onChange={(url) => set("story_image_url", url)} />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="cat-banner-h">Home catering banner heading</label>
            <input id="cat-banner-h" className={inputClass} value={form.catering_banner_heading} onChange={(e) => set("catering_banner_heading", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="cat-banner-b">Home catering banner text</label>
            <textarea id="cat-banner-b" rows={2} className={inputClass} value={form.catering_banner_body} onChange={(e) => set("catering_banner_body", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <ImageUploadField label="Catering banner photo" value={form.catering_banner_image_url} onChange={(url) => set("catering_banner_image_url", url)} />
          </div>
        </div>
      </section>

      <section className="card-soft p-5 sm:p-6">
        <h2 className="font-display text-xl text-foreground">About &amp; Catering pages</h2>
        <div className="mt-4 grid gap-3">
          <div>
            <label className={labelClass} htmlFor="about-h">About page heading</label>
            <input id="about-h" className={inputClass} value={form.about_heading} onChange={(e) => set("about_heading", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="about-intro">About page intro</label>
            <textarea id="about-intro" rows={2} className={inputClass} value={form.about_intro} onChange={(e) => set("about_intro", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="about-s1">About story paragraph 1</label>
            <textarea id="about-s1" rows={2} className={inputClass} value={form.about_story_1} onChange={(e) => set("about_story_1", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="about-s2">About story paragraph 2</label>
            <textarea id="about-s2" rows={2} className={inputClass} value={form.about_story_2} onChange={(e) => set("about_story_2", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="catering-h">Catering page heading</label>
            <input id="catering-h" className={inputClass} value={form.catering_heading} onChange={(e) => set("catering_heading", e.target.value)} />
          </div>
          <div>
            <label className={labelClass} htmlFor="catering-intro">Catering page intro</label>
            <textarea id="catering-intro" rows={2} className={inputClass} value={form.catering_intro} onChange={(e) => set("catering_intro", e.target.value)} />
          </div>
        </div>
      </section>

      <section className="card-soft p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl text-foreground">Guest reviews</h2>
          <button
            type="button"
            onClick={() =>
              set("reviews", [...(form.reviews || []), { quote: "", author: "", source: "Google Review" }])
            }
            className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted"
          >
            <Plus className="h-3.5 w-3.5" /> Add review
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {(form.reviews || []).map((rev, idx) => (
            <div key={idx} className="rounded-xl border border-border/70 bg-background/60 p-3.5">
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  className={inputClass}
                  placeholder="Guest name"
                  value={rev.author || ""}
                  onChange={(e) => {
                    const next = [...form.reviews];
                    next[idx] = { ...next[idx], author: e.target.value };
                    set("reviews", next);
                  }}
                />
                <div className="flex gap-2">
                  <input
                    className={inputClass}
                    placeholder="Source (e.g. Google Review)"
                    value={rev.source || ""}
                    onChange={(e) => {
                      const next = [...form.reviews];
                      next[idx] = { ...next[idx], source: e.target.value };
                      set("reviews", next);
                    }}
                  />
                  <button
                    type="button"
                    aria-label="Remove review"
                    onClick={() => set("reviews", form.reviews.filter((_, i) => i !== idx))}
                    className="rounded-lg border border-border px-2.5 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  placeholder="Review quote"
                  className={`${inputClass} sm:col-span-2`}
                  value={rev.quote || ""}
                  onChange={(e) => {
                    const next = [...form.reviews];
                    next[idx] = { ...next[idx], quote: e.target.value };
                    set("reviews", next);
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-end">
        <button type="submit" disabled={saving} className="btn btn-solid !py-2.5 !text-[0.65rem] disabled:opacity-50">
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          {saving ? "Saving…" : "Save all website text"}
        </button>
      </div>
    </form>
  );
}
