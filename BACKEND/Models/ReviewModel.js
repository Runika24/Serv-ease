const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    // productId: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "Service",
    //   required: true,
    // },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    },
    comment: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",
    required: true,
},
  },
  {
    timestamps: true,
  }
);


module.exports = mongoose.model('Review', reviewSchema);


