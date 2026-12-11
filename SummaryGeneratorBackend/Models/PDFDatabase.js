require("dotenv").config();
let mongoose = require("mongoose");

let Sch = new mongoose.Schema({
  UserID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
    // index: true,
  },
  Text: {
    type: String,
    required: true,
  },
});

let Model = mongoose.model("Chat", Sch);
module.exports = Model;
