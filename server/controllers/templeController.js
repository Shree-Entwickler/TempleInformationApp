const Temple = require('../models/Temple.js');
const Category = require('../models/Category');

// @desc    Get all temples with optional category/region filters
// @route   GET /api/temples
const getTemples = async (req, res) => {
  try {
    const { category, region, state } = req.query;
    let query = {};

    if (category) query.category = category;
    if (region) query.region = region;
    if (state) query["location.state"] = state;

    const temples = await Temple.find(query);
    res.status(200).json({ success: true, count: temples.length, data: temples });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
// @desc    Create a new category classification or region
// @route   POST /api/temples/meta/categories
const createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all categories and regions for filters
// @route   GET /api/temples/meta/categories
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get single temple details
// @route   GET /api/temples/:id
const getTempleById = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) return res.status(404).json({ success: false, error: "Temple not found" });
    
    res.status(200).json({ success: true, data: temple });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Find temples near a specific coordinate (Location-Based Discovery)
// @route   GET /api/temples/nearby
const getNearbyTemples = async (req, res) => {
  try {
    const { lng, lat, distanceInKM } = req.query;

    if (!lng || !lat) {
      return res.status(404).json({ success: false, error: "Please provide valid lng and lat parameters" });
    }

    // Convert KM to meters (Default fallback: 50km radius)
    const radiusInMeters = (parseFloat(distanceInKM) || 50) * 1000;

    const temples = await Temple.find({
      "location.coordinates": {
        $near: {
          $geometry: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: radiusInMeters
        }
      }
    });

    res.status(200).json({ success: true, count: temples.length, data: temples });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Create a new Temple Record
// @route   POST /api/temples
const createTemple = async (req, res) => {
  try {
    const temple = await Temple.create(req.body);
    res.status(201).json({ success: true, data: temple });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

module.exports = { getTemples, getTempleById, getNearbyTemples, createTemple, getCategories, createCategory };