import {
  createProductController,
  getProductsController,
} from "@/backend/controllers/productController";

export async function GET() {
  return getProductsController();
}

export async function POST(req: Request) {
  return createProductController(req);
}
