import express from "express";
import { login, logout, signUp } from "../controller/authController.js";
const router = express.Router();
// console.log("I am here at authRoute.js")
router.post('/login',login);
router.post('/logout',logout);
router.post('/signUp',signUp);
export default router;