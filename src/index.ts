import "dotenv/config";
import { ApolloServer } from "apollo-server";
import { typeDefs } from "./graphql/shema";
import { resolvers as employeeResolvers } from "./graphql/resolvers/empResolvers";
import { departmentResolvers } from "./graphql/resolvers/depResolvers";
import { connectDB } from "./config/db";
import { injectSeeds } from "./seeds";
import { handleError } from "./utils/errorHandler";

(async () => {
  try {
    await connectDB();
    await injectSeeds();

    const server = new ApolloServer({
      typeDefs,
      resolvers: [employeeResolvers, departmentResolvers],
    });

    const { url } = await server.listen({ port: 4000 });
    console.log(`🚀 GraphQL API ready at ${url}`);
  } catch (error) {
    handleError(error, "Error starting the server");
  }
})();
