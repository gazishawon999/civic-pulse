import { getAuthHandlers } from "@/lib/auth";
import { validateEmailDomainForRegistration, normalizeEmail } from "@/lib/email-domain";

export const runtime = "nodejs";

/** Awaits DB-backed auth initialization; returns null if it is unavailable. */
async function loadHandlers() {
  try {
    return await getAuthHandlers();
  } catch (error) {
    console.error(
      "Failed to initialize auth database connection:",
      error?.name ?? "Error",
    );
    return null;
  }
}

function authUnavailable() {
  return Response.json(
    { message: "Authentication service is temporarily unavailable. Please try again." },
    { status: 500 },
  );
}

export async function GET(request) {
  const handlers = await loadHandlers();
  if (!handlers) return authUnavailable();
  return handlers.GET(request);
}

export async function POST(request) {
  const url = new URL(request.url);
  const isManualSignUp = url.pathname.endsWith("/sign-up/email");

  // Manual email/password registration only. Do not affect Google OAuth or other auth flows.
  if (isManualSignUp) {
    let body = null;
    try {
      body = await request.clone().json();
    } catch {
      // If body cannot be parsed here, let Better Auth handle the request validation.
      body = null;
    }

    if (body && typeof body === "object" && "email" in body) {
      const email = normalizeEmail(body.email);
      const emailError = await validateEmailDomainForRegistration(email);
      if (emailError) {
        return Response.json(
          { message: emailError, code: "INVALID_EMAIL" },
          { status: 400 }
        );
      }
    }
  }

  const handlers = await loadHandlers();
  if (!handlers) return authUnavailable();
  return handlers.POST(request);
}
