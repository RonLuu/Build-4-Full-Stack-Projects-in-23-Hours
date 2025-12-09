import express from 'express'
import { addProduct, delProduct, getProducts, putProduct } from '../controller/product.controller.js';

const router = express.Router();

router.get("/", getProducts)
router.post("/", addProduct)
router.delete("/:id", delProduct)
router.put("/:id", putProduct)

export default router