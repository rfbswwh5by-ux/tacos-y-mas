import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { hasDatabase } from "@/lib/db.server";
import { SAMPLE_HOURS, SAMPLE_SPECIALS, SITE_DEFAULTS, STARTER_MENU_ITEMS, GALLERY } from "@/data/site";

function items(result) {
  if (!result) return [];
  if (Array.isArray(result)) return result;
  return result.items || [];
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}

export const getSiteData = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  if (!hasDatabase()) {
    return { hours: SAMPLE_HOURS, closures: [], settings: SITE_DEFAULTS };
  }
  const db = context.getDb().asServiceRole;
  const { ensureSeeded } = await import("@/lib/seed.server");
  await ensureSeeded(db).catch(() => null);
  const [hoursRes, closuresRes, settingsRes] = await Promise.all([
    db.entities.Hours.list({ sort: "sort_order", limit: 20 }),
    db.entities.Closure.list({ sort: "date", limit: 100 }),
    db.entities.SiteSetting.list({ limit: 1 }),
  ]);

  return {
    hours: items(hoursRes),
    closures: items(closuresRes),
    settings: items(settingsRes)[0] || SITE_DEFAULTS,
  };
});

export const getMenuData = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  if (!hasDatabase()) {
    return {
      items: STARTER_MENU_ITEMS.map((item, i) => ({ ...item, id: `starter-${i}` })),
      specials: SAMPLE_SPECIALS.map((s, i) => ({ ...s, id: `special-${i}` })),
    };
  }
  const db = context.getDb().asServiceRole;
  const { ensureSeeded } = await import("@/lib/seed.server");
  await ensureSeeded(db).catch(() => null);
  const [menuRes, specialsRes] = await Promise.all([
    db.entities.MenuItem.list({ sort: "sort_order", limit: 500 }),
    db.entities.DailySpecial.list({ sort: "sort_order", limit: 50 }),
  ]);

  return {
    items: items(menuRes).filter((item) => !item.hidden),
    specials: items(specialsRes).filter((special) => special.active !== false),
  };
});

export const getSpecials = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  if (!hasDatabase()) return SAMPLE_SPECIALS;
  const db = context.getDb().asServiceRole;
  const { ensureSeeded } = await import("@/lib/seed.server");
  await ensureSeeded(db).catch(() => null);
  const res = await db.entities.DailySpecial.list({ sort: "sort_order", limit: 50 });
  return items(res).filter((special) => special.active !== false);
});

export const getGalleryPhotos = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  if (!hasDatabase()) return GALLERY;
  const db = context.getDb().asServiceRole;
  const { ensureSeeded } = await import("@/lib/seed.server");
  await ensureSeeded(db).catch(() => null);
  const res = await db.entities.GalleryPhoto.list({ sort: "sort_order", limit: 60 });
  return items(res);
});

export const getTruckEvents = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  if (!hasDatabase()) return [];
  const db = context.getDb().asServiceRole;
  const { ensureSeeded } = await import("@/lib/seed.server");
  await ensureSeeded(db).catch(() => null);
  const res = await db.entities.TruckEvent.list({ sort: "date", limit: 100 });
  return items(res).filter((event) => event.published !== false);
});

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(40),
  email: z.string().trim().max(160).optional().default(""),
  event_date: z.string().trim().max(40).optional().default(""),
  guest_count: z.number().int().min(1).max(5000).optional(),
  location: z.string().trim().max(200).optional().default(""),
  event_type: z.enum(["wedding", "corporate", "private", "festival", "other"]).default("other"),
  notes: z.string().trim().max(2000).optional().default(""),
});

export const submitCateringInquiry = createServerFn({ method: "POST" })
  .validator(inquirySchema)
  .handler(async ({ data, context }) => {
    const db = context.getDb().asServiceRole;
    const { contactAllowed } = await import("@/lib/admin.server");
    const allowed = await contactAllowed(db).catch(() => true);
    if (!allowed) {
      throw new Error("Too many quote requests from this device. Please call us directly.");
    }
    const created = await db.entities.CateringInquiry.create({
      name: data.name,
      phone: data.phone,
      email: data.email || "",
      event_date: data.event_date || "",
      guest_count: data.guest_count,
      location: data.location || "",
      event_type: data.event_type,
      notes: data.notes || "",
      status: "new",
    });

    // Optional Resend notification email if RESEND_API_KEY and notification_email are set.
    try {
      const settingsRes = await db.entities.SiteSetting.list({ limit: 1 });
      const settings = items(settingsRes)[0];
      const notifyTo = settings?.notification_email || globalThis.process?.env?.CATERING_NOTIFY_EMAIL || "";
      if (notifyTo && globalThis.process?.env?.RESEND_API_KEY) {
        const html = `
          <h2>New catering inquiry for ${escapeHtml(settings?.name || "Tacos Y Mas")}</h2>
          <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
          <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
          ${data.email ? `<p><strong>Email:</strong> ${escapeHtml(data.email)}</p>` : ""}
          ${data.event_date ? `<p><strong>Event date:</strong> ${escapeHtml(data.event_date)}</p>` : ""}
          ${data.guest_count ? `<p><strong>Guests:</strong> ${escapeHtml(data.guest_count)}</p>` : ""}
          ${data.location ? `<p><strong>Location:</strong> ${escapeHtml(data.location)}</p>` : ""}
          <p><strong>Event type:</strong> ${escapeHtml(data.event_type)}</p>
          ${data.notes ? `<p><strong>Notes:</strong> ${escapeHtml(data.notes)}</p>` : ""}
        `;
        await db.integrations.Core.SendEmail({
          to: notifyTo,
          from_name: settings?.name || "Tacos Y Mas",
          subject: `New catering inquiry from ${data.name}`,
          html,
        });
      }
    } catch (err) {
      console.error("Catering notification email skipped:", err?.message || err);
    }

    return { ok: true, id: created?.id };
  });

// ---- Owner panel server functions ----------------------------------------

export const adminApi = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(async ({ data, context }) => {
    const { adminAction } = await import("@/lib/admin.server");
    return adminAction(context.getDb(), data || {});
  });

export const uploadFile = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(async ({ data, context }) => {
    const { adminUpload } = await import("@/lib/admin.server");
    const file = data?.get?.("file");
    const token = String(data?.get?.("token") || "");
    return adminUpload(context.getDb(), { file, token });
  });

export const recoverAccess = createServerFn({ method: "POST" })
  .validator((data) => data)
  .handler(async ({ data, context }) => {
    const { recoverCredential } = await import("@/lib/admin.server");
    return recoverCredential(context.getDb(), data?.code, data?.setupKey);
  });
