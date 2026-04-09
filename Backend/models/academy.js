const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const academySchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  description: String,
  category: {
    type: String,
    enum: ["gym","sport","yoga"],
    required: true,
  },
   images: {
    type: [String],
    default: ["/images/default.jpg"],
  },
  
  price: Number,
  city: String,
  location: String,
});

const Academy = mongoose.model("Academy", academySchema);
module.exports = Academy;