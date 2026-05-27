const express = require('express');
const router = express.Router();
const { 
  getTemples, 
  getTempleById, 
  getNearbyTemples, 
  createTemple ,
  getCategories, 
  createCategory
} = require('../controllers/templeController');

// Location Route must be registered before the /:id parameter route

router.route('/meta/categories')
  .get(getCategories)
  .post(createCategory);

router.get('/nearby', getNearbyTemples);
router.route('/')
  .get(getTemples)
  .post(createTemple);
  

router.route('/:id')
  .get(getTempleById);

  
module.exports = router;