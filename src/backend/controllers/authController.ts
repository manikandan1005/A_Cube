import { connectDB } from "@/backend/config/db";
import { UserModel } from "@/backend/models/User";
import {
  AUTH_COOKIE_NAME,
  getSessionUser,
  hashPassword,
  signAuthToken,
  verifyPassword,
} from "@/backend/lib/auth";
import { fail, ok } from "@/backend/lib/response";

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 24 * 7, // 7 days
};

export async function registerController(req: Request) {
  try {
    const body = await req.json();
    const username = String(body.username ?? "").trim();
    const identifier = String(body.identifier ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (!username || !identifier || password.length < 6) {
      return fail(
        "Username, email/phone, and password (min 6 chars) are required.",
        400
      );
    }

    await connectDB();

    const existing = await UserModel.findOne({ identifier });
    if (existing) {
      return fail("An account with this email or phone already exists.", 409);
    }

    const passwordHash = await hashPassword(password);
    const user = await UserModel.create({
      username,
      identifier,
      passwordHash,
    });

    const token = await signAuthToken({
      sub: String(user._id),
      username: user.username,
      identifier: user.identifier,
      role: user.role,
    });

    const response = ok(
      {
        id: String(user._id),
        username: user.username,
        identifier: user.identifier,
        role: user.role,
      },
      201
    );
    response.cookies.set(AUTH_COOKIE_NAME, token, COOKIE_OPTIONS);
    return response;
  } catch (error) {
    console.error("registerController error:", error);
    return fail("Unable to register user.", 500);
  }
}

export async function loginController(req: Request) {
  try {
    const body = await req.json();
    const identifier = String(body.identifier ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (!identifier || !password) {
      return fail("Email/phone and password are required.", 400);
    }

    await connectDB();

    const user = await UserModel.findOne({ identifier }).select("+passwordHash");
    if (!user) {
      return fail("Invalid credentials.", 401);
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return fail("Invalid credentials.", 401);
    }

    const token = await signAuthToken({
      sub: String(user._id),
      username: user.username,
      identifier: user.identifier,
      role: user.role,
    });

    const response = ok({
      id: String(user._id),
      username: user.username,
      identifier: user.identifier,
      role: user.role,
    });
    response.cookies.set(AUTH_COOKIE_NAME, token, COOKIE_OPTIONS);
    return response;
  } catch (error) {
    console.error("loginController error:", error);
    return fail("Unable to log in.", 500);
  }
}

export async function logoutController() {
  const response = ok({ loggedOut: true });
  response.cookies.set(AUTH_COOKIE_NAME, "", {
    ...COOKIE_OPTIONS,
    maxAge: 0,
  });
  return response;
}

export async function meController() {
  const session = await getSessionUser();
  if (!session) {
    return fail("Unauthorized", 401);
  }
  return ok(session);
}
