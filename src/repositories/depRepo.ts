import { getDB } from "../config/db";
import { handleError } from "../utils/errorHandler";

export const getAllDepartments = async () => {
  try {
    const db = getDB();
    return await db.collection("departments").find().toArray();
  } catch (error) {
    handleError(error, "Error fetching all departments");
  }
};

export const getDepartmentById = async (id: string) => {
  try {
    const db = getDB();
    return await db.collection("departments").findOne({ id });
  } catch (error) {
    handleError(error, `Error fetching department with id ${id}`);
  }
};

export const addDepartment = async (data: any) => {
  try {
    const db = getDB();
    const result = await db.collection("departments").insertOne(data);
    return { id: result.insertedId, ...data };
  } catch (error) {
    handleError(error, "Error adding department");
  }
};
