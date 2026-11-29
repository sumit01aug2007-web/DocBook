
import express from "express";
import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

import {
  createDoctorProfile,
  getAllDoctors,
  getMyDoctorProfile,
} from "../controllers/doctorController.js";

const router = express.Router();

// Public: Get all available doctors
router.get("/", getAllDoctors);

// Protected: Get logged-in doctor's profile
router.get("/me", protect, authorize("doctor"), getMyDoctorProfile);

// Protected: Create doctor profile
router.post("/", protect, authorize("doctor"), createDoctorProfile);

export default router;
