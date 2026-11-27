import { connectDB } from "@/backend/config/db";
import { ProductModel } from "@/backend/models/Product";
import { getSessionUser } from "@/backend/lib/auth";
import { fail, ok } from "@/backend/lib/response";
import { PRODUCTS_DATA } from "@/constants/home";

export async function getProductsController() {
  try {
    await connectDB();
    let products = await ProductModel.find().sort({ createdAt: 1 }).lean();

    if (products.length === 0) {
      await ProductModel.insertMany(
        PRODUCTS_DATA.map(({ id: _id, ...rest }) => rest)
      );
      products = await ProductModel.find().sort({ createdAt: 1 }).lean();
    }

    return ok(products);
  } catch (error) {
    console.error("getProductsController error:", error);
    return fail("Unable to fetch products.", 500);
  }
}

export async function createProductController(req: Request) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return fail("Authentication required.", 401);
    }

    const body = await req.json();
    const { name, type, price, image, badge, description } = body;

    if (!name || !type || price === undefined || !image || !description) {
      return fail("Missing required product fields.", 400);
    }

    await connectDB();
    const created = await ProductModel.create({
      name,
      type,
      price: Number(price),
      image,
      badge: badge || "New",
      description,
    });

    return ok(created, 201);
  } catch (error) {
    console.error("createProductController error:", error);
    return fail("Unable to create product.", 500);
  }
}
