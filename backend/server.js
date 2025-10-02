import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import Product from "./models/product.model.js";
import productroutes from "./routes/product.routes.js";
import path from "path";
const __dirname = path.resolve();

dotenv.config();
const app = express();
app.use(express.json());
app.use("/api/products", productroutes);
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  connectDB();
  console.log("Port is started at 5000 port");
});
//j8lEuvvMcC0E3Ii0
// mongodb+srv://saumyaharsh72_db_user:j8lEuvvMcC0E3Ii0@cluster0.scz7ouh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
