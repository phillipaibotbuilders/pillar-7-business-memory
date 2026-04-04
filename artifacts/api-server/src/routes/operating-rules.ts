import { Router, type IRouter } from "express";
import { eq, sql } from "drizzle-orm";
import { db, operatingRulesTable } from "@workspace/db";
import {
  CreateOperatingRuleBody,
  UpdateOperatingRuleBody,
  GetOperatingRuleParams,
  GetOperatingRuleResponse,
  UpdateOperatingRuleParams,
  UpdateOperatingRuleResponse,
  DeleteOperatingRuleParams,
  ListOperatingRulesResponse,
  ListOperatingRulesQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/operating-rules", async (req, res): Promise<void> => {
  const query = ListOperatingRulesQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  let dbQuery = db.select().from(operatingRulesTable).$dynamic();

  if (query.data.status) {
    dbQuery = dbQuery.where(eq(operatingRulesTable.status, query.data.status));
  }

  const rules = await dbQuery.orderBy(operatingRulesTable.updatedAt);
  res.json(ListOperatingRulesResponse.parse(rules));
});

router.post("/operating-rules", async (req, res): Promise<void> => {
  const parsed = CreateOperatingRuleBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [rule] = await db.insert(operatingRulesTable).values({
    title: parsed.data.title,
    ruleType: parsed.data.ruleType,
    statement: parsed.data.statement,
    appliesTo: parsed.data.appliesTo,
    status: parsed.data.status,
    notes: parsed.data.notes ?? null,
  }).returning();

  res.status(201).json(GetOperatingRuleResponse.parse(rule));
});

router.get("/operating-rules/:id", async (req, res): Promise<void> => {
  const params = GetOperatingRuleParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [rule] = await db.select().from(operatingRulesTable).where(eq(operatingRulesTable.id, params.data.id));

  if (!rule) {
    res.status(404).json({ error: "Operating rule not found" });
    return;
  }

  res.json(GetOperatingRuleResponse.parse(rule));
});

router.put("/operating-rules/:id", async (req, res): Promise<void> => {
  const params = UpdateOperatingRuleParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateOperatingRuleBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updateData: Record<string, unknown> = {};
  if (parsed.data.title !== undefined) updateData.title = parsed.data.title;
  if (parsed.data.ruleType !== undefined) updateData.ruleType = parsed.data.ruleType;
  if (parsed.data.statement !== undefined) updateData.statement = parsed.data.statement;
  if (parsed.data.appliesTo !== undefined) updateData.appliesTo = parsed.data.appliesTo;
  if (parsed.data.status !== undefined) updateData.status = parsed.data.status;
  if ("notes" in parsed.data) updateData.notes = parsed.data.notes ?? null;
  updateData.updatedAt = sql`now()`;

  const [rule] = await db.update(operatingRulesTable).set(updateData).where(eq(operatingRulesTable.id, params.data.id)).returning();

  if (!rule) {
    res.status(404).json({ error: "Operating rule not found" });
    return;
  }

  res.json(UpdateOperatingRuleResponse.parse(rule));
});

router.delete("/operating-rules/:id", async (req, res): Promise<void> => {
  const params = DeleteOperatingRuleParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [rule] = await db.delete(operatingRulesTable).where(eq(operatingRulesTable.id, params.data.id)).returning();

  if (!rule) {
    res.status(404).json({ error: "Operating rule not found" });
    return;
  }

  res.sendStatus(204);
});

export default router;
