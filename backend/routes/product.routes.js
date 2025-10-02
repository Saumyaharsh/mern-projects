import express from "express";
import mongoose from "mongoose";
const router = express.Router();

import Product from "../models/product.model.js";
import {
  createproduct,
  updateproduct,
  allproducts,
  deleteproduct,
} from "../controllers/product.controller.js";
router.post("/", createproduct);
router.put("/:id", updateproduct);
router.get("/", allproducts);
router.delete("/:id", deleteproduct);
export default router;
