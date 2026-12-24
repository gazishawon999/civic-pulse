import { Router } from "express";
import express from "express";
import { verifyJWT } from "../middleware/auth.js";

const router = Router();

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
// Base64 expands binary data by ~1/3, so the JSON body limit is sized above 5 MB of image data.
const MAX_JSON_BODY_BYTES = 8 * 1024 * 1024;
const IMGBB_UPLOAD_URL = "https://api.imgbb.com/1/upload";

// Detect the real image type from magic bytes; never trust a client-supplied MIME type.
export function detectImageType(buffer) {
  if (!buffer || buffer.length < 3) return null;
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { mime: "image/jpeg", extension: "jpg" };
  }
  if (
    buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47 &&
    buffer[4] === 0x0d && buffer[5] === 0x0a && buffer[6] === 0x1a && buffer[7] === 0x0a
  ) {
    return { mime: "image/png", extension: "png" };
  }
  if (
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    return { mime: "image/webp", extension: "webp" };
  }
  return null;
}

function imageError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

// Decode and validate a base64 image payload. Throws errors carrying an HTTP status + safe message.
export function decodeAndValidateImage(image) {
  if (typeof image !== "string" || !image.trim()) {
    throw imageError(400, "Please choose an image to upload.");
  }
  const base64 = image.trim().replace(/^data:[^;,]*;base64,/i, "").replace(/\s/g, "");
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(base64) || base64.length % 4 === 1) {
    throw imageError(400, "Please choose a valid JPEG, PNG, or WebP image.");
  }
  const buffer = Buffer.from(base64, "base64");
  if (!buffer.length) {
    throw imageError(400, "Please choose a valid JPEG, PNG, or WebP image.");
  }
  if (buffer.length > MAX_IMAGE_BYTES) {
    throw imageError(413, "Image is too large. Please choose an image up to 5 MB.");
  }
  const type = detectImageType(buffer);
  if (!type) {
    throw imageError(400, "Only JPEG, JPG, PNG, or WebP images are supported.");
  }
  return { buffer, ...type };
}

function safeFileName(name, extension) {
  const base = String(name ?? "")
    .split(/[\\/]/)
    .pop()
    .replace(/\.[^.]*$/, "")
    .replace(/[^A-Za-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return `${base || "event-thumbnail"}.${extension}`;
}

// Auth first so unauthenticated requests never reach the body parser or ImgBB.
router.use(verifyJWT);
router.use(express.json({ limit: MAX_JSON_BODY_BYTES }));

// Private: upload an event thumbnail to ImgBB and return its direct URL.
router.post("/thumbnail", async (req, res, next) => {
  try {
    const { buffer, mime, extension } = decodeAndValidateImage(req.body?.image);

    const apiKey = process.env.IMGBB_API_KEY;
    if (!apiKey) {
      return res.status(503).json({
        message: "Image upload is not configured. Please enter an image URL manually.",
      });
    }

    const form = new FormData();
    form.append("image", new Blob([buffer], { type: mime }), safeFileName(req.body?.name, extension));
    form.append("name", safeFileName(req.body?.name, extension).replace(/\.[^.]*$/, ""));

    let uploadRes;
    try {
      uploadRes = await fetch(`${IMGBB_UPLOAD_URL}?key=${encodeURIComponent(apiKey)}`, {
        method: "POST",
        body: form,
        signal: AbortSignal.timeout(30000),
      });
    } catch (err) {
      // Never log the request URL: it contains the API key.
      console.error("ImgBB upload request failed:", err.name || "unknown error");
      return res.status(502).json({
        message: "Image upload failed. Please try again or enter an image URL manually.",
      });
    }

    const payload = await uploadRes.json().catch(() => null);
    const url = payload?.success ? payload?.data?.url : null;
    if (!uploadRes.ok || typeof url !== "string" || !url.startsWith("https://")) {
      console.error("ImgBB upload failed with status:", uploadRes.status);
      return res.status(502).json({
        message: "Image upload failed. Please try again or enter an image URL manually.",
      });
    }

    return res.json({ url });
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ message: err.message });
    }
    return next(err);
  }
});

// Body-parser failures (e.g. payload too large) get a safe message; no request data is logged.
// eslint-disable-next-line no-unused-vars
router.use((err, req, res, next) => {
  if (err.type === "entity.too.large") {
    return res
      .status(413)
      .json({ message: "Image is too large. Please choose an image up to 5 MB." });
  }
  return res.status(err.status || 400).json({ message: "Invalid upload request." });
});

export default router;
