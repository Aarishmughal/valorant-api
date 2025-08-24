const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const Weapon = require('./../models/weapon');

dotenv.config({
    path: './config.env',
});

// DATABASE CONNECTION
const DB = process.env.DATABASE.replace(
    '<DATABASE_PASSWORD>',
    process.env.DATABASE_PASSWORD,
);
mongoose
    .connect(DB, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => {
        console.log('Database Connection Successful!');
    });

// READ JSON FILE
const weapons = JSON.parse(
    fs.readFileSync(`${__dirname}/weapons.json`, 'utf-8'),
);

// IMPORT DATA INTO DATABASE
const importData = async () => {
    try {
        await Weapon.create(weapons);
        console.log('Data Successfully Loaded!');
    } catch (err) {
        console.log(err);
    }
    process.exit();
};

// DELETE ALL EXISTING DATA FROM COLLECTION
const deleteData = async () => {
    try {
        await Weapon.deleteMany();
        console.log('Data Successfully Deleted!');
    } catch (err) {
        console.log(err);
    }
    process.exit();
};

if (process.argv[2] === '--import') {
    importData();
} else if (process.argv[2] === '--delete') {
    deleteData();
}
