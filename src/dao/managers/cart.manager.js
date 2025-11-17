import cartModel from "../models/cart.model.js";

export default class CartManager {

    create = () => cartModel.create({ products: [] });

    getById = (cid) =>
        cartModel.findById(cid).populate("products.product");

    addProduct = async (cid, pid) => {
        const cart = await cartModel.findById(cid);
        if (!cart) return null;

        const existing = cart.products.find(p => p.product.toString() === pid);

        if (existing) existing.quantity++;
        else cart.products.push({ product: pid, quantity: 1 });

        return cart.save();
    };

    updateProducts = (cid, products) =>
        cartModel.findByIdAndUpdate(
            cid,
            { products },
            { new: true }
        ).populate("products.product");

    updateQuantity = async (cid, pid, quantity) => {
        const cart = await cartModel.findById(cid);
        if (!cart) return null;

        const item = cart.products.find(p => p.product.toString() === pid);
        if (!item) return null;

        item.quantity = quantity;
        return cart.save();
    };

    deleteProduct = async (cid, pid) => {
        const cart = await cartModel.findById(cid);
        if (!cart) return null;

        cart.products = cart.products.filter(
            p => p.product.toString() !== pid
        );

        return cart.save();
    };

    empty = (cid) =>
        cartModel.findByIdAndUpdate(
            cid,
            { products: [] },
            { new: true }
        );
}