const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true, 
    unique: true, 
    trim: true 
  },
  type: { 
    type: String, 
    required: true, 
    enum: ['Classification', 'Region'], 
    default: 'Classification' 
  }, // Differentiates between a spiritual grouping (Classification) vs a geographic split (Region)
  description: { 
    type: String, 
    required: true 
  },
  featuredImage: { 
    type: String, 
    default: 'default-category.jpg' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);