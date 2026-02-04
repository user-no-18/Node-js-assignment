import { createNote, updateNote, getNotes, searchNotes } from "../controller/noteController.js";

import express from "express";
const router = express.Router();    

router.post("/create", createNote);
router.put("/update/:id", updateNote);
router.get("/get", getNotes);
router.get("/search", searchNotes);
export default router;