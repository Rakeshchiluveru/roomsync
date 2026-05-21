const mongoose =
require("mongoose");

const roomSchema =
new mongoose.Schema({

  roomName: {

    type: String,

    required: true

  },

  roomId: {

    type: String,

    required: true,

    unique: true

  },

  rent: {

    type: Number,

    default: 0

  },

  adminId: {

    type:
    mongoose.Schema.Types.ObjectId,

    ref: "User"

  }

});

module.exports =
mongoose.model(
  "Room",
  roomSchema
);