import { type DB } from "./database/db";
import type { Services } from "./service";

export interface Context {
  services: Services;
  db: DB;
}
