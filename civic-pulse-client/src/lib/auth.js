import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { nextCookies, toNextJsHandler } from "better-auth/next-js";
import { MongoClient } from "mongodb";

// Cache the in-flight/established connection and auth initialization on
// globalThis so concurrent requests and warm serverless invocations share
// one MongoClient. A failed connection attempt is evicted (see below) so a
// later request can create a fresh client instead of reusing a dead one.
const globalForMongo = globalThis;
const mongoCache = (globalForMongo.__civicPulseMongoCache ??= {
  client: null,
  connectionPromise: null,
  authPromise: null,
  handlersPromise: null,
});

/**
 * Returns the shared connection promise, creating the MongoClient and
 * starting its connection on first use. Concurrent callers all receive the
 * same promise. If connecting fails, the cached promise/client are cleared
 * and the failed client is closed, so the next call retries with a fresh
 * client rather than a permanently closed topology.
 */
export function ensureMongoConnection() {
  if (mongoCache.connectionPromise) {
    return mongoCache.connectionPromise;
  }

  let client;
  try {
    client = new MongoClient(process.env.MONGODB_URI);
  } catch (error) {
    // Construction failed (e.g. invalid URI); nothing is cached.
    return Promise.reject(error);
  }
  mongoCache.client = client;

  const connectionPromise = client.connect().then(
    () => client,
    async (error) => {
      if (mongoCache.connectionPromise === connectionPromise) {
        mongoCache.connectionPromise = null;
        mongoCache.client = null;
      }
      await client.close().catch(() => undefined);
      throw error;
    },
  );

  mongoCache.connectionPromise = connectionPromise;
  return connectionPromise;
}

/**
 * Lazily creates the Better Auth instance bound to a successfully connected
 * MongoDB client, and caches it. Concurrent callers share one creation; a
 * failed initialization clears the cache so a later request can retry.
 */
export function getAuth() {
  if (mongoCache.authPromise) {
    return mongoCache.authPromise;
  }

  const authPromise = ensureMongoConnection()
    .then((client) => {
      const db = client.db(process.env.MONGODB_DB);
      return betterAuth({
        baseURL: process.env.BETTER_AUTH_URL,
        secret: process.env.BETTER_AUTH_SECRET,
        database: mongodbAdapter(db),
        emailAndPassword: {
          enabled: true,
          minPasswordLength: 6,
          autoSignIn: true,
        },
        socialProviders: {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          },
        },
        session: { cookieCache: { enabled: true, maxAge: 5 * 60 } },
        // jwt() lets the Express server verify users via /api/auth/jwks
        plugins: [jwt(), nextCookies()],
      });
    })
    .catch((error) => {
      if (mongoCache.authPromise === authPromise) {
        mongoCache.authPromise = null;
        mongoCache.handlersPromise = null;
      }
      throw error;
    });

  mongoCache.authPromise = authPromise;
  return authPromise;
}

/** Returns the shared Next.js handlers, created once from the cached auth instance. */
export function getAuthHandlers() {
  if (mongoCache.handlersPromise) {
    return mongoCache.handlersPromise;
  }

  const handlersPromise = getAuth()
    .then((auth) => toNextJsHandler(auth))
    .catch((error) => {
      if (mongoCache.handlersPromise === handlersPromise) {
        mongoCache.handlersPromise = null;
      }
      throw error;
    });

  mongoCache.handlersPromise = handlersPromise;
  return handlersPromise;
}
