import { Router, type IRouter } from "express";
import healthRouter from "./health";
import processNotesRouter from "./process-notes";
import trainingGuidesRouter from "./training-guides";
import operatingRulesRouter from "./operating-rules";
import summaryRouter from "./summary";

const router: IRouter = Router();

router.use(healthRouter);
router.use(processNotesRouter);
router.use(trainingGuidesRouter);
router.use(operatingRulesRouter);
router.use(summaryRouter);

export default router;
