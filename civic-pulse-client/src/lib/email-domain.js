import { resolveMx } from "node:dns/promises";

const EMAIL_FORMAT = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

export function normalizeEmail(email) {
  return String(email ?? "").trim().toLowerCase();
}

export function getEmailFormatError(email) {
  const value = normalizeEmail(email);
  if (!value) return "Email is required";
  if (value.includes("..") || !EMAIL_FORMAT.test(value)) {
    return "Enter a valid email address";
  }
  const [local, domain] = value.split("@");
  if (!local || !domain || local.length > 64 || domain.length > 255) {
    return "Enter a valid email address";
  }
  return "";
}

export function getEmailDomain(email) {
  const value = normalizeEmail(email);
  const at = value.lastIndexOf("@");
  if (at === -1) return "";
  return value.slice(at + 1).trim().toLowerCase();
}

async function resolveMxWithTimeout(domain, timeoutMs = 4000) {
  let timer;
  try {
    return await Promise.race([
      resolveMx(domain),
      new Promise((_, reject) => {
        timer = setTimeout(() => {
          const err = new Error("DNS lookup timed out");
          err.code = "DNS_TIMEOUT";
          reject(err);
        }, timeoutMs);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Validates that an email domain appears able to receive mail by checking MX records.
 * This does NOT prove an individual mailbox exists (no SMTP probing).
 */
export async function validateEmailDomainForRegistration(email) {
  const formatError = getEmailFormatError(email);
  if (formatError) return formatError;

  const domain = getEmailDomain(email);
  if (!domain) return "Enter a valid email address";

  try {
    const records = await resolveMxWithTimeout(domain, 4000);
    const hasValidMx = Array.isArray(records)
      && records.some((r) => r && typeof r.exchange === "string" && r.exchange.trim() && r.exchange.trim() !== ".");
    if (!hasValidMx) {
      return "This email domain cannot receive emails. Please use a different email address.";
    }
    return "";
  } catch (err) {
    const code = String(err?.code || "");

    // Domain has no MX / does not exist / no DNS data for MX.
    if (code === "ENODATA" || code === "ENOTFOUND" || code === "ENOTIMP") {
      return "This email domain cannot receive emails. Please use a different email address.";
    }

    // Domain exists but DNS config is broken in a way that prevents mail delivery.
    if (code === "ESERVFAIL" || code === "EREFUSED") {
      return "This email domain cannot receive emails. Please use a different email address.";
    }

    // Timeout / transient DNS issues: fail gracefully with a clear retry message.
    if (code === "DNS_TIMEOUT" || code === "ETIMEOUT" || code === "ECONNREFUSED" || code === "EAI_AGAIN") {
      return "We couldn't verify the email domain right now. Please try again.";
    }

    // Unknown DNS failure: do not crash registration; ask user to retry.
    return "We couldn't verify the email domain right now. Please try again.";
  }
}
