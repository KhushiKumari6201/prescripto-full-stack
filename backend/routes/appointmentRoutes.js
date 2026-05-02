import express from "express";
import { bookAppointment, acceptAppointment } from "../controllers/appointmentController.js";

const router = express.Router();

router.post("/book", bookAppointment);
router.post("/accept", acceptAppointment);

export default router;