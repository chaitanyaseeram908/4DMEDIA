import { Router, type IRouter } from "express";
import { eq, asc } from "drizzle-orm";
import { db, comparisonsTable } from "@workspace/db";
import {
  CreateComparisonBody,
  UpdateComparisonBody,
  UpdateComparisonParams,
  DeleteComparisonParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/comparisons", async (_req, res) => {
  const items = await db
    .select()
    .from(comparisonsTable)
    .orderBy(asc(comparisonsTable.sortOrder), asc(comparisonsTable.createdAt));
  res.json(items.map((item) => ({ ...item, createdAt: item.createdAt.toISOString() })));
});

router.post("/comparisons", async (req, res) => {
  const body = CreateComparisonBody.parse(req.body);
  const [item] = await db.insert(comparisonsTable).values(body).returning();
  res.status(201).json({ ...item, createdAt: item.createdAt.toISOString() });
});

router.patch("/comparisons/:id", async (req, res) => {
  const { id } = UpdateComparisonParams.parse({ id: Number(req.params.id) });
  const body = UpdateComparisonBody.parse(req.body);
  const [item] = await db
    .update(comparisonsTable)
    .set(body)
    .where(eq(comparisonsTable.id, id))
    .returning();
  if (!item) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...item, createdAt: item.createdAt.toISOString() });
});

router.delete("/comparisons/:id", async (req, res) => {
  const { id } = DeleteComparisonParams.parse({ id: Number(req.params.id) });
  await db.delete(comparisonsTable).where(eq(comparisonsTable.id, id));
  res.status(204).send();
});

export default router;
