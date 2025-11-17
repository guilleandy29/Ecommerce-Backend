import CartManager from "../dao/managers/cart.manager.js";
const cartManager = new CartManager();

export const createCart = async (req, res) => {
    const cart = await cartManager.create();
    res.json({ status: "success", cart });
};

export const getCart = async (req, res) => {
    const { cid } = req.params;
    const cart = await cartManager.getById(cid);
    if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });
    res.json({ status: "success", cart });
};

export const addProduct = async (req, res) => {
    const { cid, pid } = req.params;
    const cart = await cartManager.addProduct(cid, pid);
    if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });
    res.json({ status: "success", cart });
};

export const updateCart = async (req, res) => {
    const { cid } = req.params;
    const { products } = req.body;
    const cart = await cartManager.updateProducts(cid, products);
    res.json({ status: "success", cart });
};

export const updateQuantity = async (req, res) => {
    const { cid, pid } = req.params;
    const { quantity } = req.body;
    const cart = await cartManager.updateQuantity(cid, pid, quantity);
    res.json({ status: "success", cart });
};

export const deleteProduct = async (req, res) => {
    const { cid, pid } = req.params;
    const cart = await cartManager.deleteProduct(cid, pid);
    res.json({ status: "success", cart });
};

export const emptyCart = async (req, res) => {
    const { cid } = req.params;
    const cart = await cartManager.empty(cid);
    res.json({ status: "success", cart });
};
