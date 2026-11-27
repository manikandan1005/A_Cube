import { connectDB } from "@/backend/config/db";
import { OrderModel } from "@/backend/models/Order";
import { getSessionUser } from "@/backend/lib/auth";
import { fail, ok } from "@/backend/lib/response";

export async function getOrdersController() {
  try {
    const session = await getSessionUser();
    if (!session) {
      return fail("Authentication required.", 401);
    }

    await connectDB();
    const filter =
      session.role === "admin" ? {} : { userId: session.sub };
    const orders = await OrderModel.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return ok(orders);
  } catch (error) {
    console.error("getOrdersController error:", error);
    return fail("Unable to fetch orders.", 500);
  }
}

export async function createOrderController(req: Request) {
  try {
    const session = await getSessionUser();
    const body = await req.json();

    const customerName = String(body.customerName ?? "").trim();
    const productName = String(body.productName ?? "").trim();
    const deliveryDate = String(body.deliveryDate ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!customerName || !productName || !deliveryDate || !message) {
      return fail("All order fields are required.", 400);
    }

    await connectDB();
    const order = await OrderModel.create({
      userId: session?.sub,
      customerName,
      productName,
      deliveryDate,
      message,
    });

    return ok(order, 201);
  } catch (error) {
    console.error("createOrderController error:", error);
    return fail("Unable to create order.", 500);
  }
}
