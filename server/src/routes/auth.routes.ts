import { Router } from "express";
import { getCurretnOrganization, loginOrganization, registerOrganization } from "../controllers/auth.controller.js";
import isAuth from "../middleware/auth.middelware.js";
const router = Router();

router.post("/register",registerOrganization);
router.post("/login",loginOrganization);

// protected routes

   router.get("/me",isAuth,getCurretnOrganization);

export default router;