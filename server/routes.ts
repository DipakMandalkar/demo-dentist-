import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.appointments.list.path, async (req, res) => {
    const appointments = await storage.getAppointments();
    res.json(appointments);
  });

  app.post(api.appointments.create.path, async (req, res) => {
    try {
      const input = api.appointments.create.input.parse({
        ...req.body,
        date: new Date(req.body.date)
      });
      const appointment = await storage.createAppointment(input);
      res.status(201).json(appointment);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.patch(api.appointments.updateStatus.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const input = api.appointments.updateStatus.input.parse(req.body);
      const appointment = await storage.updateAppointmentStatus(id, input.status);
      res.status(200).json(appointment);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      return res.status(404).json({ message: "Appointment not found" });
    }
  });

  app.get(api.contacts.list.path, async (req, res) => {
    const contacts = await storage.getContacts();
    res.json(contacts);
  });

  app.post(api.contacts.create.path, async (req, res) => {
    try {
      const input = api.contacts.create.input.parse(req.body);
      const contact = await storage.createContact(input);
      res.status(201).json(contact);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.contacts.delete.path, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await storage.deleteContact(id);
      res.status(204).send();
    } catch (err) {
      res.status(404).json({ message: "Contact not found" });
    }
  });

  // Seed data function
  async function seedDatabase() {
    try {
      const existingAppointments = await storage.getAppointments();
      if (existingAppointments.length === 0) {
        await storage.createAppointment({
          name: "John Doe",
          phone: "1234567890",
          email: "john@example.com",
          date: new Date(Date.now() + 86400000), // Tomorrow
          treatment: "Root Canal"
        });
        await storage.createAppointment({
          name: "Jane Smith",
          phone: "0987654321",
          email: "jane@example.com",
          date: new Date(Date.now() + 172800000), // Day after tomorrow
          treatment: "Dental Implants"
        });
      }

      const existingContacts = await storage.getContacts();
      if (existingContacts.length === 0) {
        await storage.createContact({
          name: "Alice Johnson",
          email: "alice@example.com",
          message: "I would like to know more about teeth whitening."
        });
      }
    } catch (e) {
      console.error("Error seeding database:", e);
    }
  }

  // Call seed on startup
  seedDatabase().catch(console.error);

  return httpServer;
}
