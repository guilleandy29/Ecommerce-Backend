import productModel from "../models/product.model.js";

export default class ProductManager {
    getAll = () => productModel.find();

    getById = (id) => productModel.findById(id);

    paginate = (filter, options) =>
        productModel.paginate(filter, options);

    create = (data) => productModel.create(data);

    update = (id, data) =>
        productModel.findByIdAndUpdate(id, data, { new: true });

    delete = (id) => productModel.findByIdAndDelete(id);
}