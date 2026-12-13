/**
 * Scratch2Build — Week 7 Assignment #7
 * File: controllers/eventController.js
 *
 * INSTRUCTIONS:
 * Implement all 5 CRUD controller handlers using non-blocking `fs/promises`
 * (`readFile` / `writeFile`) against `data/events.json`.
 *
 * Event Schema:
 * {
 *   id: string,        // e.g., `evt_${Date.now()}`
 *   title: string,     // required non-empty string
 *   category: string,  // required non-empty string
 *   date: string,      // required non-empty string (YYYY-MM-DD)
 *   capacity: number   // optional positive number (default: 50)
 * }
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, "..", "data", "events.json");

/**
 * Helper: Reads and parses events array from disk asynchronously.
 */
async function readEventsFromDisk() {
  const raw = await fs.readFile(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

/**
 * Helper: Serializes and writes updated events array to disk asynchronously.
 */
async function writeEventsToDisk(events) {
  await fs.writeFile(DATA_PATH, JSON.stringify(events, null, 2), "utf-8");
}

/**
 * 1. GET /api/events
 * - Return `200 OK` with `{ count: events.length, events }`.
 */
export async function getAllEvents(req, res, next) {
  try {
    // TODO: Read events from disk and send 200 JSON response
    res.status(501).json({ error: "getAllEvents not implemented yet" });
  } catch (error) {
    next(error);
  }
}

/**
 * 2. GET /api/events/:id
 * - Find event matching `req.params.id`.
 * - If not found, return `404 Not Found` with `{ error: "..." }`.
 * - If found, return `200 OK` with the event object.
 */
export async function getEventById(req, res, next) {
  try {
    // TODO: Find event by req.params.id or return 404
    res.status(501).json({ error: "getEventById not implemented yet" });
  } catch (error) {
    next(error);
  }
}

/**
 * 3. POST /api/events
 * - Validate that `title`, `category`, and `date` are non-empty strings.
 * - If invalid, return `400 Bad Request` with `{ error: "..." }`.
 * - Create new event object (`id: \`evt_${Date.now()}\``), persist to disk,
 *   and return `201 Created` with the newly created event.
 */
export async function createEvent(req, res, next) {
  try {
    // TODO: Validate req.body, append new event, write to disk, and return 201
    res.status(501).json({ error: "createEvent not implemented yet" });
  } catch (error) {
    next(error);
  }
}

/**
 * 4. PUT /api/events/:id
 * - Find event matching `req.params.id`; return `404 Not Found` if missing.
 * - Validate updated fields (`title`, `category`, `date`); return `400 Bad Request` if invalid.
 * - Update record without overwriting `id`, persist to disk, and return `200 OK`.
 */
export async function updateEvent(req, res, next) {
  try {
    // TODO: Validate, update matching event, save to disk, and return 200
    res.status(501).json({ error: "updateEvent not implemented yet" });
  } catch (error) {
    next(error);
  }
}

/**
 * 5. DELETE /api/events/:id
 * - Find event matching `req.params.id`; return `404 Not Found` if missing.
 * - Remove event from array, persist updated list to disk, and return `200 OK`.
 */
export async function deleteEvent(req, res, next) {
  try {
    // TODO: Delete matching event, save to disk, and return 200 confirmation
    res.status(501).json({ error: "deleteEvent not implemented yet" });
  } catch (error) {
    next(error);
  }
}
