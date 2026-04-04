import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, trainingGuidesTable } from "@workspace/db";
import {
  CreateTrainingGuideBody,
  UpdateTrainingGuideBody,
  GetTrainingGuideParams,
  GetTrainingGuideResponse,
  UpdateTrainingGuideParams,
  UpdateTrainingGuideResponse,
  DeleteTrainingGuideParams,
  ListTrainingGuidesResponse,
  ListTrainingGuidesQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/training-guides", async (req, res): Promise<void> => {
  const query = ListTrainingGuidesQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  let dbQuery = db.select().from(trainingGuidesTable).$dynamic();

  if (query.data.status) {
    dbQuery = dbQuery.where(eq(trainingGuidesTable.status, query.data.status));
  }

  const guides = await dbQuery.orderBy(trainingGuidesTable.updatedAt);
  res.json(ListTrainingGuidesResponse.parse(guides));
});

router.post("/training-guides", async (req, res): Promise<void> => {
  const parsed = CreateTrainingGuideBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [guide] = await db.insert(trainingGuidesTable).values({
    title: parsed.data.title,
    audience: parsed.data.audience,
    summary: parsed.data.summary,
    checklist: parsed.data.checklist,
    linkedProcessNoteId: parsed.data.linkedProcessNoteId ?? null,
    status: parsed.data.status,
    notes: parsed.data.notes ?? null,
  }).returning();

  res.status(201).json(GetTrainingGuideResponse.parse(guide));
});

router.get("/training-guides/:id", async (req, res): Promise<void> => {
  const params = GetTrainingGuideParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [guide] = await db.select().from(trainingGuidesTable).where(eq(trainingGuidesTable.id, params.data.id));

  if (!guide) {
    res.status(404).json({ error: "Training guide not found" });
    return;
  }

  res.json(GetTrainingGuideResponse.parse(guide));
});

router.put("/training-guides/:id", async (req, res): Promise<void> => {
  const params = UpdateTrainingGuideParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateTrainingGuideBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updateData: Record<string, unknown> = {};
  if (parsed.data.title !== undefined) updateData.title = parsed.data.title;
  if (parsed.data.audience !== undefined) updateData.audience = parsed.data.audience;
  if (parsed.data.summary !== undefined) updateData.summary = parsed.data.summary;
  if (parsed.data.checklist !== undefined) updateData.checklist = parsed.data.checklist;
  if ("linkedProcessNoteId" in parsed.data) updateData.linkedProcessNoteId = parsed.data.linkedProcessNoteId ?? null;
  if (parsed.data.status !== undefined) updateData.status = parsed.data.status;
  if ("notes" in parsed.data) updateData.notes = parsed.data.notes ?? null;
  updateData.updatedAt = sql`now()`;

  const [guide] = await db.update(trainingGuidesTable).set(updateData).where(eq(trainingGuidesTable.id, params.data.id)).returning();

  if (!guide) {
    res.status(404).json({ error: "Training guide not found" });
    return;
  }

  res.json(UpdateTrainingGuideResponse.parse(guide));
});

router.delete("/training-guides/:id", async (req, res): Promise<void> => {
  const params = DeleteTrainingGuideParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [guide] = await db.delete(trainingGuidesTable).where(eq(trainingGuidesTable.id, params.data.id)).returning();

  if (!guide) {
    res.status(404).json({ error: "Training guide not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
