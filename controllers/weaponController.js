const Weapon = require('./../models/weapon');

exports.getAllWeapons = async (req, res) => {
    try {
        const weapons = await Weapon.find();
        res.status(200).json({
            status: 'success',
            weapons,
        });
    } catch (err) {
        res.status(404).json({
            status: 'fail',
            message: 'Resource not found.',
        });
    }
};
exports.getWeapon = async (req, res) => {
    try {
        const weapon = await Weapon.findById(req.params.id);
        res.status(200).json({
            status: 'success',
            weapon,
        });
    } catch (err) {
        res.status(404).json({
            status: 'fail',
            message: 'Resource not found.',
        });
    }
};
