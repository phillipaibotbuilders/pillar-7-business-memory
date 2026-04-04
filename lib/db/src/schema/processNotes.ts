import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const processNotesTable = pgTable("process_notes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  purpose: text("purpose").notNull(),
  steps: text("steps").notNull(),
  appliesToRole: text("applies_to_role"),
  linkedJobType: text("linked_job_type"),
  status: text("status").notNull().default("draft"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertProcessNoteSchema = createInsertSchema(processNotesTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertProcessNote = z.infer<typeof insertProcessNoteSchema>;
export type ProcessNote = typeof processNotesTable.$inferSelect;
