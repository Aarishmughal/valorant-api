const mongoose = require('mongoose');

const damageSchema = new mongoose.Schema(
    {
        Head: {
            '0-30m': Number,
            '30-50m': Number,
        },
        Body: {
            '0-30m': Number,
            '30-50m': Number,
        },
        Legs: {
            '0-30m': Number,
            '30-50m': Number,
        },
    },
    { _id: false },
);

const weaponSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'A Weapon must have a Name.'],
        unique: true,
        trim: true,
    },
    class: {
        type: String,
        required: [true, 'A Weapon must have a Class.'],
        unique: true,
        trim: true,
    },
    price: {
        type: Number,
        required: [true, 'A Weapon must have a Price.'],
    },
    damage: { type: damageSchema },
    penetration: {
        type: String,
        enum: ['High', 'Medium', 'Low'],
    },
    ammo: {
        type: Number,
    },
    reserveAmmo: {
        type: Number,
    },
    mode: {
        type: String,
    },
    fireRate: {
        type: Number,
    },
});
const Weapon = mongoose.model('Weapon', weaponSchema);

module.exports = Weapon;
