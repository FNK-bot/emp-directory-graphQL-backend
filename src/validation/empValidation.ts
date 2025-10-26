import { z } from "zod";

export const employeeSchema = z.object({
  name: z.string().min(2, "Name is required"),
  position: z.string().min(2, "Position is required"),
  department: z.string().min(2, "Department is required"),
  salary: z.number().positive("Salary must be positive"),
});
