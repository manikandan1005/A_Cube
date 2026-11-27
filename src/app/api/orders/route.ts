import {
  createOrderController,
  getOrdersController,
} from "@/backend/controllers/orderController";

export async function GET() {
  return getOrdersController();
}

export async function POST(req: Request) {
  return createOrderController(req);
}
