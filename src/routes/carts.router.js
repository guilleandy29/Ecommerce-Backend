import { Router } from "express";
import {
    createCart,
    getCart,
    addProduct,
    updateCart,
    updateQuantity,
    deleteProduct,
    emptyCart
} from "../controllers/carts.controller.js";

const router = Router();

router.post("/", createCart);
router.get("/:cid", getCart);
router.post("/:cid/product/:pid", addProduct);
router.put("/:cid", updateCart);
router.put("/:cid/products/:pid", updateQuantity);
router.delete("/:cid/products/:pid", deleteProduct);
router.delete("/:cid", emptyCart);

export default router;