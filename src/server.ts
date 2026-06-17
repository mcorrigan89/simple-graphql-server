import { createServer } from "http";
import { createSchema, createYoga } from "graphql-yoga";
import { resolvers } from "./generated/resolvers.generated";
import { typeDefs } from "./generated/typeDefs.generated";
import { db } from "./database/db";
import { initServices } from "./service";

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  context: () => {
    console.log("STARTING NEW REQUEST!");
    return { db, services: initServices(db) };
  },
});
const server = createServer(yoga);
export { server };
