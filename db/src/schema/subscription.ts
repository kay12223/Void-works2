import { pgTable, text, serial, integer, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const subscriptionTable = pgTable("subscription", {
  id: serial("id").primaryKey(),
  plan: text("plan").notNull().default("free"),
  maxAccounts: integer("max_accounts").notNull().default(6),
  maxStorageMb: numeric("max_storage_mb", { precision: 10, scale: 2 }).notNull().default("5"),
  expiresAt: text("expires_at"),
  extraAccounts: integer("extra_accounts").notNull().default(0),
  extraStorageMb: numeric("extra_storage_mb", { precision: 10, scale: 2 }).notNull().default("0"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertSubscriptionSchema = createInsertSchema(subscriptionTable).omit({ id: true, updatedAt: true });
export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;
export type Subscription = typeof subscriptionTable.$inferSelect;
