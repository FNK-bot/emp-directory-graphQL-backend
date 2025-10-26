import { z } from "zod";

export const departmentSchema = z.object({
  name: z.string().min(2, "Department name is required"),
  floor: z.number().int().positive("Floor must be a positive number"),
});
