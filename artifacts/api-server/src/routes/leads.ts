import { Router, type IRouter } from "express";
import { eq, desc, sql } from "drizzle-orm";
import { db, leadsTable } from "@workspace/db";
import {
  CreateLeadBody,
  DeleteLeadParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/leads/stats", async (_req, res) => {
  const total = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(leadsTable);

  const bySource = await db
    .select({
      source: leadsTable.source,
      count: sql<number>`count(*)::int`,
    })
    .from(leadsTable)
    .groupBy(leadsTable.source);

  const byService = await db
    .select({
      service: leadsTable.service,
      count: sql<number>`count(*)::int`,
    })
    .from(leadsTable)
    .groupBy(leadsTable.service);

  const recent = await db
    .select()
    .from(leadsTable)
    .orderBy(desc(leadsTable.createdAt))
    .limit(5);

  res.json({
    total: total[0]?.count ?? 0,
    bySource,
    byService,
    recent: recent.map((l) => ({ ...l, createdAt: l.createdAt.toISOString() })),
  });
});

router.get("/leads", async (_req, res) => {
  const leads = await db
    .select()
    .from(leadsTable)
    .orderBy(desc(leadsTable.createdAt));
  res.json(leads.map((l) => ({ ...l, createdAt: l.createdAt.toISOString() })));
});

router.post("/leads", async (req, res) => {
  const body = CreateLeadBody.parse(req.body);
  const [lead] = await db.insert(leadsTable).values(body).returning();
  res.status(201).json({ ...lead, createdAt: lead.createdAt.toISOString() });
});

router.delete("/leads/:id", async (req, res) => {
  const { id } = DeleteLeadParams.parse({ id: Number(req.params.id) });
  await db.delete(leadsTable).where(eq(leadsTable.id, id));
  res.status(204).send();
});

export default router;
