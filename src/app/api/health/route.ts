import { connectDB } from "@/backend/config/db";
import { fail, ok } from "@/backend/lib/response";

export async function GET() {
  try {
    await connectDB();
    return ok({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("Health check error:", error);
    return fail("Database connection failed.", 500);
  }
}
