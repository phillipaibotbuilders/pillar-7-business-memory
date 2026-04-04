import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, processNotesTable, trainingGuidesTable, operatingRulesTable } from "@workspace/db";
import { GetSummaryResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/summary", async (_req, res): Promise<void> => {
  const allProcessNotes = await db.select({ status: processNotesTable.status }).from(processNotesTable);
  const allTrainingGuides = await db.select({ status: trainingGuidesTable.status }).from(trainingGuidesTable);
  const allOperatingRules = await db.select({ status: operatingRulesTable.status }).from(operatingRulesTable);

  const summary = {
    activeProcessNotes: allProcessNotes.filter(n => n.status === "active").length,
    activeTrainingGuides: allTrainingGuides.filter(g => g.status === "active").length,
    activeOperatingRules: allOperatingRules.filter(r => r.status === "active").length,
    draftProcessNotes: allProcessNotes.filter(n => n.status === "draft").length,
    draftTrainingGuides: allTrainingGuides.filter(g => g.status === "draft").length,
    totalProcessNotes: allProcessNotes.length,
    totalTrainingGuides: allTrainingGuides.length,
    totalOperatingRules: allOperatingRules.length,
  };

  res.json(GetSummaryResponse.parse(summary));
});

export default router;
