import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const operatingRulesTable = pgTable("operating_rules", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  ruleType: text("rule_type").notNull(),
  statement: text("statement").notNull(),
  appliesTo: text("applies_to").notNull(),
  status: text("status").notNull().default("active"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertOperatingRuleSchema = createInsertSchema(operatingRulesTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertOperatingRule = z.infer<typeof insertOperatingRuleSchema>;
export type OperatingRule = typeof operatingRulesTable.$inferSelect;
