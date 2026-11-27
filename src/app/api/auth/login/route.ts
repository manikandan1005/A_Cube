import { loginController } from "@/backend/controllers/authController";

export async function POST(req: Request) {
  return loginController(req);
}
