## 📋 Summary of Changes
- [ ] Configured `express.json()` and custom request logger middleware (`[ISO_TIMESTAMP] METHOD URL`) in `server.js`
- [ ] Mapped all 5 RESTful CRUD routes (`GET`, `POST`, `PUT`, `DELETE`) in `routes/eventRoutes.js`
- [ ] Implemented non-blocking `fs/promises` disk persistence (`data/events.json`) and status guards (`200`, `201`, `400`, `404`) in `controllers/eventController.js`
- [ ] Excluded `node_modules/` via `.gitignore`

---

## 🧠 Concept Explanation (Mandatory — 2 Sentences Minimum)
*Answer in your own words: Why must `app.use(express.json())` and custom middleware call `next()` (or register before routes), and why do we use `fs/promises` (`async/await`) instead of `fs.readFileSync` in an Express server?*
> [Write your 2-sentence explanation here]

---

## 🧪 Test Assertions (`http://localhost:8000`)
*Verify every endpoint in Thunder Client, Postman, or `curl` and mark each assertion once confirmed:*

| Endpoint & Method | Test Case | Expected Status | Actual Status | Pass? |
| :--- | :--- | :--- | :--- | :--- |
| `GET /api/health` | Server health check responds | `200 OK` | `[e.g., 200]` | [ ] |
| `GET /api/events` | Fetches full events list from `data/events.json` | `200 OK` | `[e.g., 200]` | [ ] |
| `POST /api/events` | Missing `title`, `category`, or `date` triggers validation guard | `400 Bad Request` | `[e.g., 400]` | [ ] |
| `POST /api/events` | Valid payload creates event & persists to disk across server restart | `201 Created` | `[e.g., 201]` | [ ] |
| `GET /api/events/:id` | Non-existent ID is rejected cleanly | `404 Not Found` | `[e.g., 404]` | [ ] |
| `PUT /api/events/:id` | Updates existing event without overwriting `id` | `200 OK` | `[e.g., 200]` | [ ] |
| `DELETE /api/events/:id` | Deletes existing event and updates `data/events.json` | `200 OK` | `[e.g., 200]` | [ ] |

---

## 📸 Screenshots of Code & Verification (If Applicable)
*Paste screenshots below showing your Thunder Client / `curl` responses (`201 Created` & `400 Bad Request`), terminal request logs, or updated `data/events.json`:*
> [Drag & drop or paste screenshots here]

---

## 🐛 4-Step Bug Report & Debugging Log
*Did you encounter any bugs or blockers while building this assignment? Fill out the log below using our **4-Step Unblocking Protocol** (or mark "Zero Blockers" if everything ran cleanly):*

> **Reminder — Scratch2Build 4-Step Unblocking Rule:**
> 1. **Inspect Logs & State:** Check terminal stack traces, HTTP status codes, and `data/events.json` contents.
> 2. **Check Official Docs:** Consult Express.js or Node.js (`fs/promises`) documentation.
> 3. **Ask Your Pod Lead:** Share your findings in your Squad Discord channel.
> 4. **Escalate to `#technical-support`:** Post a structured Expected vs. Actual report with terminal/code screenshots.

- [ ] **No blockers encountered** — All endpoints and persistence checks passed on the first run.
- [ ] **Blocker encountered & resolved** — Documented below:
  - **1. Inspect (Error / Stack Trace Observed):** `[Paste exact terminal error or unexpected HTTP status]`
  - **2. Docs / Root Cause Found:** `[What caused it? e.g., forgot next() in logger middleware, missing await on fs.readFile, or port 8000 already in use]`
  - **3. Expected vs. Actual Behavior:**
    - *Expected:* `[e.g., POST /api/events returns 201 Created with new JSON object]`
    - *Actual:* `[e.g., Request hung indefinitely / req.body was undefined]`
  - **4. Final Fix Applied (Pod / Support Reference if used):** `[Describe the code change that fixed it]`

---

## 🤝 Peer Review & Submission Check
- [ ] PR targets `main` from `feature/[your-name]-event-api`
- [ ] Completed at least **1 constructive inline code review comment** (under **Files changed**) on a squadmate's PR
