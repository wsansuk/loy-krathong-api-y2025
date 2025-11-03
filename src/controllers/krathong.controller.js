const Krathong = require("../models/krathong.model");

// Create a new Krathong
const createKrathong = async (req, res) => {
  try {
    const { krathong_type, emp_name, emp_department, emp_wish } = req.body;

    // Validate required fields
    if (!krathong_type || !emp_name || !emp_department) {
      return res.status(400).json({
        response_code: '0001',
        response_message: 'Invalid JSON format - missing required fields'
      });
    }

    // Create new Krathong
    const krathong = await Krathong.create({
      krathong_type,
      emp_name,
      emp_department,
      emp_wish: emp_wish || null,
      created_at: new Date()
    });

    return res.status(201).json({
      response_code: '0000',
      response_message: 'Krathong created successfully',
      data: krathong
    });
  } catch (error) {
    console.error('Error creating Krathong:', error);
    return res.status(500).json({
      response_code: '0004',
      response_message: 'Failed to create Krathong'
    });
  }
};

// Get latest 20 Krathongs
const getKrathongs = async (req, res) => {
  try {
    const krathongs = await Krathong.findAll({
      limit: 20,
      order: [["created_at", "DESC"]],
    });
    res.json({ data: krathongs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ response_code: "0500", response_message: "Internal server error" });
  }
};

module.exports = { createKrathong, getKrathongs };
