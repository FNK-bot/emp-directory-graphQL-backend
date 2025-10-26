import { employeeSchema } from "../../validation/empValidation";
import * as repo from "../../repositories/empRepo";
import { GraphQLError } from "graphql";

export const resolvers = {
  Query: {
    getAllEmployees: () => repo.getAllEmployees(),
    getEmployeeDetails: (_: any, { id }: { id: string }) =>
      repo.getEmployeeDetails(id),
    getEmployeesByDepartment: (
      _: any,
      { department }: { department: string }
    ) => repo.getEmployeesByDepartment(department),
  },
  Mutation: {
    addEmployee: async (_: any, args: any) => {
      try {
        const validated = employeeSchema.parse(args);
        return await repo.addEmployee(validated);
      } catch (error: any) {
        throw new GraphQLError(error.message, {
          extensions: {
            code: "BAD_USER_INPUT",
          },
        });
      }
    },
  },
};
