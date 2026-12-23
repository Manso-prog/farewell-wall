// ─────────────────────────────────────────────────────────────
// Database connection (MongoDB Atlas). SERVER ONLY.
// One shared connection is reused by every request, instead of
// opening a new one each time (which would be slow).
// ─────────────────────────────────────────────────────────────
import dns from "node:dns";
import { MongoClient } from "mongodb";

// Some home/mobile routers refuse the special DNS lookup ("SRV") that
// mongodb+srv:// links need, giving "querySrv ECONNREFUSED". On your own
// laptop we ask public DNS servers instead. (Vercel doesn't need this.)
if (process.env.NODE_ENV !== "production") {
  const servers = ["1.1.1.1", "8.8.8.8"];
  dns.setServers(servers);
  dns.promises.setServers(servers); // the MongoDB driver uses this one
}

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri)
    throw new Error(
      "MONGODB_URI is missing. Add it to .env.local (and to Vercel later).",
    );

  if (!globalThis._farewellDb) {
    // Give up after 10 s instead of 30 s, so people see an error quickly on a bad connection
    globalThis._farewellDb = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 })
      .connect()
      .then(async (client) => {
        const db = client.db(process.env.MONGODB_DB || "farewell");
        // A Registration ID can only sign out once: the database itself enforces it
        await db.collection("signouts").createIndex({ regId: 1 }, { unique: true });
        await db.collection("notes").createIndex({ time: -1 });
        return db;
      })
      .catch((err) => {
        globalThis._farewellDb = null; // try again on the next request
        throw err;
      });
  }
  return globalThis._farewellDb;
}
