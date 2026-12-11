import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";
import { validateEmailDomainForRegistration, normalizeEmail } from "@/lib/email-domain";

const handlers = toNextJsHandler(auth);

export const { GET } = handlers;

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

  return handlers.POST(request);
}
