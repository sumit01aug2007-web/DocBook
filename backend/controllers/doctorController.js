
import Doctor from "../models/Doctor.js";

// Create doctor profile
export const createDoctorProfile = async (req, res, next) => {
  try {
    const existingDoctor = await Doctor.findOne({
      userId: req.user._id,
    });

    if (existingDoctor) {
      return res.status(409).json({
        success: false,
        message: "Doctor profile already exists",
      });
    }

    const {
      specialization,
      qualification,
      experience,
      consultationFee,
      clinicName,
      clinicAddress,
      availableDays,
    } = req.body;

    const doctor = await Doctor.create({
      userId: req.user._id,
      specialization,
      qualification,
      experience,
      consultationFee,
      clinicName,
      clinicAddress,
      availableDays,
    });

    return res.status(201).json({
      success: true,
      message: "Doctor profile created successfully",
      doctor,
    });
  } catch (error) {
    next(error);
  }
};

// Get all available doctors
export const getAllDoctors = async (req, res, next) => {
  try {
    const doctors = await Doctor.find({ isAvailable: true })
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: doctors.length,
      doctors,
    });
  } catch (error) {
    next(error);
  }
};

// Get logged-in doctor's profile
export const getMyDoctorProfile = async (req, res, next) => {
  try {
    const doctor = await Doctor.findOne({
      userId: req.user._id,
    }).populate("userId", "name email");

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      doctor,
    });
  } catch (error) {
    next(error);
  }
};
