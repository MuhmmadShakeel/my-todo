import { SingnUP,Login, logout } from "../controller/usercontroller.js";
import express from "express";
const router = express.Router();
router.post("/signup", SingnUP);
router.post("/login", Login);
router.get("/logout", logout);
export default router;