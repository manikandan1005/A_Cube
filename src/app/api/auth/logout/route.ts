import { logoutController } from "@/backend/controllers/authController";

export async function POST() {
  return logoutController();
}
