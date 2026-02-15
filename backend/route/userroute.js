import { SingnUP,Login } from "../controller/usercontroller.js";
import express from "express";
const router = express.Router();
router.post("/signup", SingnUP);
router.post("/login", Login);
export default router;