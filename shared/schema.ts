import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  totalStars: integer("total_stars").notNull().default(0),
  weeklyStars: integer("weekly_stars").notNull().default(0),
  allTimeStars: integer("all_time_stars").notNull().default(0),
  lastResetDate: text("last_reset_date").notNull().default(''),
});

export const dailyTasks = pgTable("daily_tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  taskType: text("task_type").notNull(), // vegetables, brush-morning, brush-night, learning, bedtime, hugs
  completed: boolean("completed").notNull().default(false),
  completedAt: timestamp("completed_at"),
  date: text("date").notNull(), // YYYY-MM-DD format
  stars: integer("stars").notNull().default(1),
});

export const presents = pgTable("presents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  emoji: text("emoji").notNull(),
  cost: integer("cost").notNull(),
  description: text("description").notNull(),
});

export const purchases = pgTable("purchases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  presentId: varchar("present_id").notNull(),
  purchasedAt: timestamp("purchased_at").notNull().default(sql`now()`),
  starsCost: integer("stars_cost").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  name: true,
});

export const insertDailyTaskSchema = createInsertSchema(dailyTasks).pick({
  userId: true,
  taskType: true,
  date: true,
});

export const insertPurchaseSchema = createInsertSchema(purchases).pick({
  userId: true,
  presentId: true,
  starsCost: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type DailyTask = typeof dailyTasks.$inferSelect;
export type Present = typeof presents.$inferSelect;
export type Purchase = typeof purchases.$inferSelect;
export type InsertDailyTask = z.infer<typeof insertDailyTaskSchema>;
export type InsertPurchase = z.infer<typeof insertPurchaseSchema>;
