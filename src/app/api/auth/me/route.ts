import { meController } from "@/backend/controllers/authController";

export async function GET() {
  return meController();
}
