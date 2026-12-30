// Idempotent starter content seeder. Runs once on a fresh database so the
// public site and /admin both start populated with realistic starter data that
// the owner can edit or delete freely (deleted items are never re-created).
import {
  GALLERY,
  SAMPLE_HOURS,
  SAMPLE_SPECIALS,
  SITE_DEFAULTS,
  STARTER_MENU_ITEMS,
} from "@/data/site";

let seedPromise = null;

export async function ensureSeeded(sr) {
  if (!seedPromise) {
    seedPromise = runSeed(sr).catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}

async function runSeed(sr) {
  if ((await sr.entities.SiteSeed.count({})) > 0) return;

  if ((await sr.entities.SiteSetting.count({})) === 0) {
    await sr.entities.SiteSetting.create({ ...SITE_DEFAULTS });
  }
  if ((await sr.entities.Hours.count({})) === 0) {
    for (const row of SAMPLE_HOURS) {
      await sr.entities.Hours.create(row);
    }
  }
  if ((await sr.entities.DailySpecial.count({})) === 0) {
    for (const row of SAMPLE_SPECIALS) {
      await sr.entities.DailySpecial.create(row);
    }
  }
  if ((await sr.entities.MenuItem.count({})) === 0) {
    for (const item of STARTER_MENU_ITEMS) {
      await sr.entities.MenuItem.create({ sold_out: false, hidden: false, ...item });
    }
  }
  if ((await sr.entities.GalleryPhoto.count({})) === 0) {
    for (const [index, photo] of GALLERY.entries()) {
      await sr.entities.GalleryPhoto.create({
        title: photo.title,
        image_url: photo.image_url,
        category: photo.category || "food",
        sort_order: photo.sort_order ?? index,
      });
    }
  }
  await sr.entities.SiteSeed.create({ seeded_at: new Date().toISOString() });
}
