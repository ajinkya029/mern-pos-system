import { Router } from "express";
import {
  createSale,
  listSales,
  saleStats,
} from "../controllers/saleController.js";
import { protect } from "../middleware/auth.js";
const r = Router();
r.use(protect);
r.get("/stats", saleStats);
r.get("/", listSales);
r.post("/", createSale);
export default r;
