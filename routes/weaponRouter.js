const express = require('express');
const weaponController = require('./../controllers/weaponController');

const router = express.Router();

router.route('/').get(weaponController.getAllWeapons);
router.route('/:id').get(weaponController.getWeapon);

module.exports = router;
