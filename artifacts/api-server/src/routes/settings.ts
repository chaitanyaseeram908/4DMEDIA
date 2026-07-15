import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, siteSettingsTable } from "@workspace/db";
import { UpdateSettingsBody } from "@workspace/api-zod";

const router: IRouter = Router();

async function ensureSettings() {
  const existing = await db.select().from(siteSettingsTable).limit(1);
  if (existing.length === 0) {
    const [created] = await db
      .insert(siteSettingsTable)
      .values({
        heroHeading: "Designs That Get Clicks.",
        heroTagline: "Premium creative designs for brands that want to stand out.",
        heroTaglineOptions: [
          "Designs That Get Clicks.",
          "Turning Ideas Into Scroll-Stopping Designs.",
          "Your Brand Deserves Better Graphics.",
          "Creative Designs That Drive Results.",
        ],
        statsDesigns: "999+",
        statsClients: "19+",
        statsYears: "1.5+",
        statsSatisfaction: "100%",
        whatsappNumber: "",
        instagramUrl: "",
        youtubeUrl: "",
        emailAddress: "",
      })
      .returning();
    return created;
  }
  return existing[0];
}

router.get("/settings", async (_req, res) => {
  const settings = await ensureSettings();
  res.json(settings);
});

router.patch("/settings", async (req, res) => {
  const body = UpdateSettingsBody.parse(req.body);
  const settings = await ensureSettings();
  const [updated] = await db
    .update(siteSettingsTable)
    .set(body)
    .where(eq(siteSettingsTable.id, settings.id))
    .returning();
  res.json(updated);
});

export default router;
