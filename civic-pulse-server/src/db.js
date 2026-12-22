import { MongoClient } from "mongodb";

let dbPromise;

/** Connects once and re-uses the connection (works for serverless too). */
export function getDb() {
  if (!dbPromise) {
    dbPromise = (async () => {
      const dbName = process.env.MONGODB_DB;
      if (!dbName) {
        throw new Error("MONGODB_DB is not configured");
      }

      const client = new MongoClient(process.env.MONGODB_URI);
      await client.connect();
      const db = client.db(dbName);
      await db.collection("joins").createIndex({ eventId: 1, userEmail: 1 }, { unique: true });
      await db.collection("events").createIndex({ eventDate: 1 });
      await db.collection("events").createIndex({ creatorEmail: 1 });
      console.log(`MongoDB connected: ${db.databaseName}`);
      return db;
    })().catch((err) => {
      dbPromise = undefined;
      throw err;
    });
  }
  return dbPromise;
}