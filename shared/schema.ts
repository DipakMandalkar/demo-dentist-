import { pgTable, text, serial, timestamp, varchar, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  date: timestamp("date").notNull(),
  treatment: text("treatment").notNull(),
  status: text("status").default("Pending").notNull(), // Pending, Accepted, Rejected, Completed
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const contacts = pgTable("contacts", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// === BASE SCHEMAS ===

export const insertAppointmentSchema = createInsertSchema(appointments).omit({ id: true, createdAt: true, status: true });
export const insertContactSchema = createInsertSchema(contacts).omit({ id: true, createdAt: true });

// === EXPLICIT API CONTRACT TYPES ===

// Base types
export type Appointment = typeof appointments.$inferSelect;
export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;

export type Contact = typeof contacts.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;

// Request types
export type CreateAppointmentRequest = InsertAppointment;
export type UpdateAppointmentStatusRequest = { status: string };

export type CreateContactRequest = InsertContact;

// Response types
export type AppointmentResponse = Appointment;
export type AppointmentsListResponse = Appointment[];

export type ContactResponse = Contact;
export type ContactsListResponse = Contact[];
