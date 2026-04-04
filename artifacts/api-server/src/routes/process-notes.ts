import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, processNotesTable } from "@workspace/db";
import {
  CreateProcessNoteBody,
  UpdateProcessNoteBody,
  GetProcessNoteParams,
  GetProcessNoteResponse,
  UpdateProcessNoteParams,
  UpdateProcessNoteResponse,
  DeleteProcessNoteParams,
  ListProcessNotesResponse,
  ListProcessNotesQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/process-notes", async (req, res): Promise<void> => {
  const query = ListProcessNotesQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  let dbQuery = db.select().from(processNotesTable).$dynamic();

  if (query.data.status) {
    dbQuery = dbQuery.where(eq(processNotesTable.status, query.data.status));
  }
  if (query.data.category) {
    dbQuery = dbQuery.where(eq(processNotesTable.category, query.data.category));
  }

  const notes = await dbQuery.orderBy(processNotesTable.updatedAt);
  res.json(ListProcessNotesResponse.parse(notes));
});

router.post("/process-notes", async (req, res): Promise<void> => {
  const parsed = CreateProcessNoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [note] = await db.insert(processNotesTable).values({
    title: parsed.data.title,
    category: parsed.data.category,
    purpose: parsed.data.purpose,
    steps: parsed.data.steps,
    appliesToRole: parsed.data.appliesToRole ?? null,
    linkedJobType: parsed.data.linkedJobType ?? null,
    status: parsed.data.status,
    notes: parsed.data.notes ?? null,
  }).returning();

  res.status(201).json(GetProcessNoteResponse.parse(note));
});

router.get("/process-notes/:id", async (req, res): Promise<void> => {
  const params = GetProcessNoteParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [note] = await db.select().from(processNotesTable).where(eq(processNotesTable.id, params.data.id));

  if (!note) {
    res.status(404).json({ error: "Process note not found" });
    return;
  }

  res.json(GetProcessNoteResponse.parse(note));
});

router.put("/process-notes/:id", async (req, res): Promise<void> => {
  const params = UpdateProcessNoteParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateProcessNoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updateData: Record<string, unknown> = {};
  if (parsed.data.title !== undefined) updateData.title = parsed.data.title;
  if (parsed.data.category !== undefined) updateData.category = parsed.data.category;
  if (parsed.data.purpose !== undefined) updateData.purpose = parsed.data.purpose;
  if (parsed.data.steps !== undefined) updateData.steps = parsed.data.steps;
  if ("appliesToRole" in parsed.data) updateData.appliesToRole = parsed.data.appliesToRole ?? null;
  if ("linkedJobType" in parsed.data) updateData.linkedJobType = parsed.data.linkedJobType ?? null;
  if (parsed.data.status !== undefined) updateData.status = parsed.data.status;
  if ("notes" in parsed.data) updateData.notes = parsed.data.notes ?? null;
  updateData.updatedAt = sql`now()`;

  const [note] = await db.update(processNotesTable).set(updateData).where(eq(processNotesTable.id, params.data.id)).returning();

  if (!note) {
    res.status(404).json({ error: "Process note not found" });
    return;
  }

  res.json(UpdateProcessNoteResponse.parse(note));
});

router.delete("/process-notes/:id", async (req, res): Promise<void> => {
  const params = DeleteProcessNoteParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [note] = await db.delete(processNotesTable).where(eq(processNotesTable.id, params.data.id)).returning();

  if (!note) {
    res.status(404).json({ error: "Process note not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
