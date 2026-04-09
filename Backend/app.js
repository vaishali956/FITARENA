
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
require('dotenv').config();
const multer = require("multer");

app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));


// server.js
const path = require("path");
// frontend static
app.use(express.static(path.join(__dirname, "../Frontend")));
// images static
app.use("/images", express.static(path.join(__dirname, "public/images")));



const Academy = require('./models/academy');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user');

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




const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/images"); // folder where images go
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });





//app.get("/testacademy", async (req, res) => {
//    let sampleAcademy = new academy({
//       name: "Spark Academy",
//       description: "A premier sports academy offering top-notch training and facilities for athletes of all levels.",
//       sportType: "sport",
//       price: 1000,
//       city: "Kanpur",
//       location: "123 Naubasta, Kanpur"
//    });
//
//    await sampleAcademy.save();
//    console.log("Sample academy saved to database"); //4th log statement to check if sample academy is saved successfully
//    res.send("Sample academy saved to database");
//});

app.get("/api/academies", async (req, res) => {
  try {
    const data = await Academy.find({});
    res.json(data);
  } catch (error) {
    console.error("REAL ERROR:", error);  // 👈 ADD THIS
    res.status(500).json({ message: "Server Error" });
  }
});

app.get("/api/search", async (req, res) => {
  try {
    const { city, type, rating, price } = req.query;

    let filter = {};

    if(city){
      filter.city = new RegExp(city, "i"); // case-insensitive
    }

    if(type){
      filter.category = type;
    }

    if(price){
      filter.price = { $lte: Number(price) };
    }

    let data = await Academy.find(filter);

    // rating logic (optional)
    if(rating){
      data = data.filter(item => item.rating >= Number(rating));
    }

    res.json(data);
  }
  catch(err){
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});


app.post("/api/academies", upload.array("images", 5), async (req, res) => {
  try {
    const imagePaths = req.files?.length
      ? req.files.map(file => "/images/" + file.filename)
      : ["/images/default.jpg"];

    const newAcademy = new Academy({
      ...req.body,
      images: imagePaths
    });

    await newAcademy.save();

    res.status(201).json(newAcademy);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create academy" });
  }
});


app.get("/api/academies/:id", async (req, res) => {
  try {
    const academy = await Academy.findById(req.params.id);
    res.json(academy);
  } catch (err) {
    res.status(500).json({ error: "Not found" });
  }
});


//passport configuration
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
//user serialization and deserialization
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());




app.get("/signup", (req, res) => {
  res.render("signup"); // Render the signup page (you need to create this view)
})


app.listen(5000, () => {
  console.log('Server is running on port 5000');  //1st log statement to check if server is running
});

app.get('/', (req, res) => {
  res.send('Hii i am root route'); //2nd log statement to check if root route is working
});
