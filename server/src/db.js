import { MongoClient, ServerApiVersion } from "mongodb";

let client;
let database;

export async function connectToDatabase() {
  if (database) {
    return database;
  }

  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB_NAME || "kisan_ai";

  if (!uri) {
    throw new Error("MONGODB_URI is missing. Add your Atlas connection string in server/.env.");
  }

  client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true
    }
  });

  await client.connect();
  database = client.db(dbName);
  return database;
}

export async function getCollection(name) {
  const db = await connectToDatabase();
  return db.collection(name);
}

export async function closeDatabase() {
  if (client) {
    await client.close();
  }

  client = undefined;
  database = undefined;
}
