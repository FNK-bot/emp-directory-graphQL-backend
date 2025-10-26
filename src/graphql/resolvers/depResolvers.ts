import { departmentSchema } from "../../validation/depValidation";
import * as repo from "../../repositories/depRepo";

export const departmentResolvers = {
  Query: {
    getAllDepartments: async () => repo.getAllDepartments(),
    getDepartmentById: async (_: any, { id }: { id: string }) =>
      repo.getDepartmentById(id),
  },
  Mutation: {
    addDepartment: async (_: any, args: any) => {
      const validated = departmentSchema.parse(args);
      return repo.addDepartment(validated);
    },
  },
};
