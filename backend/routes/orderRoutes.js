import express from "express";
import { getOrders, addOrder, generatePDF } from "../controllers/orderController.js";
const router = express.Router();

router.get("/", getOrders);
router.post("/", addOrder);
router.get("/generate-pdf", generatePDF);

export default router;
