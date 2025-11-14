import Staff from "../models/Staff.js";

// @desc Get all staff members
export const getStaff = async (req, res) => {
  try {
    const staff = await Staff.find();
    res.status(200).json(staff);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Add a new staff member
export const addStaff = async (req, res) => {
  try {
    const { name, position, contact, email } = req.body;

    const staff = new Staff({ name, position, contact, email });
    await staff.save();

    res.status(201).json({ message: "Staff member added successfully", staff });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete staff by ID
export const deleteStaff = async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id);
    if (!staff) return res.status(404).json({ message: "Staff not found" });

    await staff.deleteOne();
    res.status(200).json({ message: "Staff removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
