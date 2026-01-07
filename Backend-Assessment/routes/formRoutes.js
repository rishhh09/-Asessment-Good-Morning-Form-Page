import express from "express";
import { submitData } from "../controllers/formController.js";
const router = express.Router();

router.post('/submit', submitData);

export default router