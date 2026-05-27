const mongoose = require('mongoose');

const templeSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  history: { type: String, required: true },
  
  // Requirement: Category & Region Management
  category: { type: String, required: true }, // e.g., "Jyotirlinga", "Shakti Peetha"
  region: { type: String, required: true },   // e.g., "South India", "Himalayan"
  
  // Requirement: Location Management
  location: {
    city: { type: String, required: true },
    state: { type: String, required: true },
    coordinates: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true } // [Longitude, Latitude]
    }
  },
  
  // Requirement: Deity Details & Significance
  deity: {
    name: { type: String, required: true },
    significance: { type: String },
    rituals: [String]
  },
  
  // Requirement: Pilgrimage & Visitor Information
  visitorInfo: {
    darshanTimings: [{ session: String, time: String }],
    festivals: [{ name: String, month: String, description: String }],
    dressCode: { type: String, default: "Traditional wear preferred" },
    rules: [String],
    nearbyFacilities: {
      accommodation: [String],
      transport: [String]
    }
  }
}, { timestamps: true });

// Enable 2dsphere indexing for geolocation queries
templeSchema.index({ "location.coordinates": "2dsphere" });

module.exports = mongoose.model('Temple', templeSchema);