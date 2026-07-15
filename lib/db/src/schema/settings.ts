import { pgTable, text, serial, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const siteSettingsTable = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  heroHeading: text("hero_heading").notNull().default("Designs That Get Clicks."),
  heroTagline: text("hero_tagline").notNull().default("Premium creative designs for brands that want to stand out."),
  heroTaglineOptions: jsonb("hero_tagline_options").$type<string[]>().notNull().default([
    "Designs That Get Clicks.",
    "Turning Ideas Into Scroll-Stopping Designs.",
    "Your Brand Deserves Better Graphics.",
    "Creative Designs That Drive Results.",
  ]),
  statsDesigns: text("stats_designs").notNull().default("999+"),
  statsClients: text("stats_clients").notNull().default("19+"),
  statsYears: text("stats_years").notNull().default("1.5+"),
  statsSatisfaction: text("stats_satisfaction").notNull().default("100%"),
  whatsappNumber: text("whatsapp_number").notNull().default(""),
  instagramUrl: text("instagram_url").notNull().default(""),
  youtubeUrl: text("youtube_url").notNull().default(""),
  emailAddress: text("email_address").notNull().default(""),
});

export const insertSiteSettingsSchema = createInsertSchema(siteSettingsTable).omit({ id: true });
export type InsertSiteSettings = z.infer<typeof insertSiteSettingsSchema>;
export type SiteSettings = typeof siteSettingsTable.$inferSelect;
