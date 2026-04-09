
const mongoose = require('mongoose');
const initData = require('./data');

const academy = require('../models/academy');

// Connect to MongoDB
const Mongo_URL= "mongodb://127.0.0.1:27017/fitarenadb";

main().then(() => {
    console.log('Connected to MongoDB'); //3rd log statement to check if MongoDB connection is successful
}).catch((err) =>{
    console.log(err);
})

async function main() {
  await mongoose.connect(Mongo_URL);
};

const initDB = async () => {
    await academy.deleteMany({});
    await academy.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();

