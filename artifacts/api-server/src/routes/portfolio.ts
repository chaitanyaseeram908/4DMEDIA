import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, portfolioItemsTable } from "@workspace/db";
import {
  CreatePortfolioItemBody,
  UpdatePortfolioItemBody,
  UpdatePortfolioItemParams,
  DeletePortfolioItemParams,
  GetPortfolioItemParams,
  ListPortfolioItemsQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/portfolio/categories", async (_req, res) => {
  const items = await db
    .select({ category: portfolioItemsTable.category })
    .from(portfolioItemsTable);
  const categories = [...new Set(items.map((i) => i.category))];
  res.json(categories);
});

router.get("/portfolio", async (req, res) => {
  const query = ListPortfolioItemsQueryParams.parse(req.query);
  let items;
  if (query.category) {
    items = await db
      .select()
      .from(portfolioItemsTable)
      .where(eq(portfolioItemsTable.category, query.category))
      .orderBy(portfolioItemsTable.createdAt);
  } else {
    items = await db
      .select()
      .from(portfolioItemsTable)
      .orderBy(portfolioItemsTable.createdAt);
  }
  res.json(
    items.map((item) => ({
      ...item,
      createdAt: item.createdAt.toISOString(),
    }))
  );
});

router.post("/portfolio", async (req, res) => {
  const body = CreatePortfolioItemBody.parse(req.body);
  const [item] = await db.insert(portfolioItemsTable).values(body).returning();
  res.status(201).json({ ...item, createdAt: item.createdAt.toISOString() });
});

router.get("/portfolio/:id", async (req, res) => {
  const { id } = GetPortfolioItemParams.parse({ id: Number(req.params.id) });
  const [item] = await db
    .select()
    .from(portfolioItemsTable)
    .where(eq(portfolioItemsTable.id, id));
  if (!item) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...item, createdAt: item.createdAt.toISOString() });
});

router.patch("/portfolio/:id", async (req, res) => {
  const { id } = UpdatePortfolioItemParams.parse({ id: Number(req.params.id) });
  const body = UpdatePortfolioItemBody.parse(req.body);
  const [item] = await db
    .update(portfolioItemsTable)
    .set(body)
    .where(eq(portfolioItemsTable.id, id))
    .returning();
  if (!item) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...item, createdAt: item.createdAt.toISOString() });
});

router.delete("/portfolio/:id", async (req, res) => {
  const { id } = DeletePortfolioItemParams.parse({ id: Number(req.params.id) });
  await db.delete(portfolioItemsTable).where(eq(portfolioItemsTable.id, id));
  res.status(204).send();
});

export default router;
