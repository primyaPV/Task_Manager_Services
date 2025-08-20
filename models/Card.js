const mongoose = require("mongoose");

const cardSchema = new mongoose.Schema({
 user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: { type: String },
  deadline: { type: Date, required: true },
  bar: { type: String, default: "todo" } // could be: "todo", "in-progress", "done"
//   otherData: { type: mongoose.Schema.Types.Mixed }
});

module.exports = mongoose.model("Card", cardSchema);
