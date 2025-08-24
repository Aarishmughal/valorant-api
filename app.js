const express = require('express');
const morgan = require('morgan');

const weaponRouter = require('./routes/weaponRouter');

const app = express();

if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

app.use(express.json());
app.use(express.static(`${__dirname}/public`));

// APPEND TIME OF REQUEST
app.use((req, res, next) => {
    req.requestTime = new Date().toISOString();
    next();
});

// ROUTER MIDDLWARE
app.use('/api/v1/weapons', weaponRouter);

module.exports = app;
