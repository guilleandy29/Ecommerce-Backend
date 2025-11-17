import mongoose from "mongoose";

const cartCollection = "carts";

const cartSchema = new mongoose.Schema(
  {
    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "products", // referencia al modelo de productos
          required: true
        },
        quantity: {
          type: Number,
          required: true,
          default: 1,
          min: 1
        }
      }
    ]
  },
  {
    timestamps: true, // createdAt / updatedAt
    versionKey: false
  }
);

// Populate automático para cualquier findOne / find
cartSchema.pre(["find", "findOne"], function () {
  this.populate("products.product");
});

const cartModel = mongoose.model(cartCollection, cartSchema);

export default cartModel;
