import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IOrder extends Document {
  userId?: mongoose.Types.ObjectId;
  customerName: string;
  productName: string;
  deliveryDate: string;
  message: string;
  status: "pending" | "confirmed" | "delivered";
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: false },
    customerName: { type: String, required: true, trim: true },
    productName: { type: String, required: true, trim: true },
    deliveryDate: { type: String, required: true },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "delivered"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const OrderModel: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);
