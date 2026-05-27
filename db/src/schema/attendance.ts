import { pgTable, text, serial, integer, numeric, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const attendanceTable = pgTable("attendance", {
  id: serial("id").primaryKey(),
  employeeId: integer("employee_id").notNull(),
  date: text("date").notNull(),
  status: text("status").notNull().default("present"),
  checkIn: text("check_in"),
  checkOut: text("check_out"),
  lateMinutes: integer("late_minutes"),
  deduction: numeric("deduction", { precision: 10, scale: 2 }),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const attendanceSettingsTable = pgTable("attendance_settings", {
  id: serial("id").primaryKey(),
  workStartTime: text("work_start_time").notNull().default("09:00"),
  lateThresholdMinutes: integer("late_threshold_minutes").notNull().default(15),
  absentDeduction: numeric("absent_deduction", { precision: 10, scale: 2 }).notNull().default("0"),
  lateDeductionPerMinute: numeric("late_deduction_per_minute", { precision: 10, scale: 4 }).notNull().default("0"),
});

export const insertAttendanceSchema = createInsertSchema(attendanceTable).omit({ id: true, createdAt: true });
export type InsertAttendance = z.infer<typeof insertAttendanceSchema>;
export type Attendance = typeof attendanceTable.$inferSelect;

export const insertAttendanceSettingsSchema = createInsertSchema(attendanceSettingsTable).omit({ id: true });
export type InsertAttendanceSettings = z.infer<typeof insertAttendanceSettingsSchema>;
export type AttendanceSettings = typeof attendanceSettingsTable.$inferSelect;
