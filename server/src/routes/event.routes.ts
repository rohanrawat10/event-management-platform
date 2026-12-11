
import { Router } from "express";
import {
  createEvent,
  getOrganizationEvents,
  getEventById,
  updateEvent,
} from "../controllers/event.controller.js";
import isAuth from "../middleware/auth.middelware.js";

const router = Router();

router.use(isAuth);

router.post("/", createEvent);
router.get("/", getOrganizationEvents);
router.get("/:eventId", getEventById);
router.put("/:eventId", updateEvent);

export default router;
