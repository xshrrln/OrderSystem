import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  orderId: Number,
  status: { type: String, enum: ["Pending", "Shipped"] },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product"
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  orderedDate: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Order", orderSchema);
