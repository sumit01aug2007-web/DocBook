
import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

import {
  createAppointment,
  getMyAppointments,
  cancelAppointment,
  getDoctorAppointments,
  getAppointmentStats,
  rescheduleAppointment,
  completeAppointment,
} from "../controllers/appointmentController.js";

const router = express.Router();

// Patient routes
router.post("/", protect, authorize("patient"), createAppointment);
router.get("/my-appointments", protect, authorize("patient"), getMyAppointments);
router.patch("/:id/cancel", protect, authorize("patient"), cancelAppointment);
router.patch("/:id/reschedule", protect, authorize("patient"), rescheduleAppointment);

// Doctor routes
router.get("/doctor-appointments", protect, authorize("doctor"), getDoctorAppointments);
router.patch("/:id/complete", protect, authorize("doctor"), completeAppointment);

// Admin route
router.get("/statistics", protect, authorize("admin"), getAppointmentStats);

export default router;
