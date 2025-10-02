import Product from "../models/product.model.js";
import mongoose from "mongoose";

export const createproduct = async (req, res) => {
  const product = req.body;
  if (!product.name || !product.price || !product.image) {
    return res.status(400).json({ message: "Please provide all the details" });
  }
  const newproduct = new Product(product);
  try {
    newproduct.save();
    res.status(201).json({ message: "success", data: newproduct });
  } catch (e) {
    res.status(500).json({ message: "Failure", data: e });
  }
};

export const updateproduct = async (req, res) => {
  const { id } = req.params;
  const product = req.body;
  try {
    const updatedproduct = await Product.findByIdAndUpdate(id, product, {
      new: true,
    });
    res
      .status(200)
      .json({ message: "success", data: updatedproduct, success: true });
  } catch (e) {
    res.status(500).json({ message: "failure", error: e, success: false });
  }
};
export const allproducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({ message: "success", data: products });
  } catch (e) {
    res.status(500).json({ message: "failure", error: e });
  }
};

export const deleteproduct = async (req, res) => {
  const { id } = req.params;
  try {
    await Product.findByIdAndDelete(id);
    res.status(200).json({ message: "Success", success: true });
  } catch (e) {
    res.status(500).json({ message: "failure", success: false });
  }
};
