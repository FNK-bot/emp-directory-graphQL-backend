import { getDB } from "../config/db";
import { handleError } from "../utils/errorHandler";
import { v4 as uuidv4 } from "uuid";

export const getAllEmployees = async () => {
  try {
    console.log('get all employees api --> ')
    const db = getDB();
    const employees = await db.collection("employees").find().toArray();
    console.log(employees)
    return employees;
  } catch (error) {
    handleError(error, "Error fetching all employees");
  }
};

export const getEmployeeDetails = async (id: string) => {
  try {
    const db = getDB();
    const employee = await db.collection("employees").findOne({ id });
    if(!employee) return null;
    return employee
  } catch (error) {
    handleError(error, `Error fetching employee with id ${id}`);
  }
};

export const getEmployeesByDepartment = async (department: string) => {
  try {
    const db = getDB();
    return await db.collection("employees").find({ department }).toArray();
  } catch (error) {
    handleError(
      error,
      `Error fetching employees for department ${department}`
    );
  }
};

export const addEmployee = async (data: any) => {
  try {
    const db = getDB();
    const existingEmployee = await db.collection("employees").findOne({
      name: data.name,
      department: data.department,
    });

    if (existingEmployee) {
      throw new Error("Employee with this name already exists in the department");
    }

    const newId = uuidv4();

    const newEmployee = {
      id: newId,
      ...data,
    };
    await db.collection("employees").insertOne(newEmployee);

    return newEmployee;

  } catch (error) {
    handleError(error, "Error adding employee");
  }
};
