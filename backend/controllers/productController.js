import Product from "../models/Product.js";
import User from "../models/User.js";

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("user");
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addProduct = async (req, res) => {
  try {
    const { name, price } = req.body;
    // Find users not associated with any product
    const usedUserIds = await Product.distinct("user");
    const availableUsers = await User.find({ _id: { $nin: usedUserIds } });
    if (!availableUsers.length) return res.status(400).json({ message: "No available users. All users are already associated with products." });
    const user = availableUsers[0]; // Use the first available user
    const product = new Product({ name, price, user: user._id });
    await product.save();
    res.json(await product.populate("user"));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
