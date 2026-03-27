import express from "express";
import  addProduct  from "../controllers/productController.js";
import { authMiddleware, admin } from "../middleware/authMiddleware.js";

const productroutes = express.Router();

productroutes.post("/addProduct",authMiddleware, admin, addProduct);


export default productroutes;