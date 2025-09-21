import express from  "express"
import { giveUserInfo } from "../controller/userController.js";
const router = express.Router();
router.post('/view',giveUserInfo)
export default router