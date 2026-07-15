import { Router, type IRouter } from "express";
import healthRouter from "./health";
import portfolioRouter from "./portfolio";
import leadsRouter from "./leads";
import settingsRouter from "./settings";
import comparisonsRouter from "./comparisons";
import storageRouter from "./storage";

const router: IRouter = Router();

router.use(healthRouter);
router.use(portfolioRouter);
router.use(leadsRouter);
router.use(settingsRouter);
router.use(comparisonsRouter);
router.use(storageRouter);

export default router;
