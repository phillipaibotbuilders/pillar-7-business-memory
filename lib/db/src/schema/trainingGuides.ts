import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const trainingGuidesTable = pgTable("training_guides", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  audience: text("audience").notNull(),
  summary: text("summary").notNull(),
  checklist: text("checklist").notNull(),
  linkedProcessNoteId: integer("linked_process_note_id"),
  status: text("status").notNull().default("draft"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertTrainingGuideSchema = createInsertSchema(trainingGuidesTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertTrainingGuide = z.infer<typeof insertTrainingGuideSchema>;
export type TrainingGuide = typeof trainingGuidesTable.$inferSelect;
