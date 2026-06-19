import { Router } from "express";
import { register, login, profile } from "../controllers/auth.controller.js";
import isAuth from "../middlewares/isAuth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", isAuth, profile);

export default router;