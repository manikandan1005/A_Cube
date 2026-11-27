import { registerController } from "@/backend/controllers/authController";

export async function POST(req: Request) {
  return registerController(req);
}
