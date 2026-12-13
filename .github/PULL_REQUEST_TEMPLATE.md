## Summary of Changes

- Implemented the 5 REST endpoints in `routes/eventRoutes.js` and `controllers/eventController.js` with `fs/promises` persistence to `data/events.json`
- Configured the middleware pipeline in `server.js`: custom request logger, `express.json()`, router mounted at `/api/events`, and a centralized error handler

## Concept Explanation (Mandatory — 2 Sentences Minimum)

*Answer in your own words (2 sentences minimum).*

> [Write your 2-sentence explanation here]

## Verification Checklist

- [ ] Tested all 5 routes in Thunder Client / Postman (`200`, `201`, `400`, `404`)
- [ ] Stopped and restarted `node server.js`, and created/updated events persisted in `data/events.json`
- [ ] Route definitions are thin, and all `fs/promises` logic is in the controller inside `try/catch` blocks
- [ ] `node_modules/` and `.env` are excluded via `.gitignore`
- [ ] Worked on a `feature/*` branch with atomic commits (not on `main`)
- [ ] Left at least 1 constructive inline peer review on a teammate's PR
