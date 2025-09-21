import express from "express"
import upload from "../config/multerConfig.js";
import { createNote, createNoteByAI, deleteNote, getAllNotes, updateNote } from "../controller/noteController.js";
const router = express.Router();
router.post('/createNote', upload.single("image"),createNote)
router.post('/createNoteByAi',createNoteByAI)
router.get('/getAllNotes',getAllNotes)
router.post('/delete',deleteNote)
router.post('/update',updateNote)
export default router