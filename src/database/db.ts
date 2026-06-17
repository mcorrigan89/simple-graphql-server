import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { relations } from "./schema";

const client = createClient({
  url: "file:sqlite.db",
});

const db = drizzle({ client, relations });
type DB = typeof db;

export { db };
export type { DB };
