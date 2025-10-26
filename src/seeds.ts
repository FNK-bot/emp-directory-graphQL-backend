import { getDB } from "./config/db";
import { handleError } from "./utils/errorHandler";

export const injectSeeds = async () => {
  try {
    const db = getDB();

    await db.collection("departments").deleteMany({});
    await db.collection("employees").deleteMany({});

    const departments = [
      {  id:'d1', name: "Engineering", floor: 3 },
      {  id:'d2', name: "HR", floor: 2 },
      {  id:'d3', name: "Marketing", floor: 1 },
    ];
    await db.collection("departments").insertMany(departments);

    const employees = [
      {
        id: "emp1",
        name: "Alice",
        position: "Frontend Developer",
        department: "Engineering",
        salary: 60000,
      },
      {
        id: "emp2",
        name: "Bob",
        position: "Backend Developer",
        department: "Engineering",
        salary: 65000,
      },
      {
        id: "emp3",
        name: "Carol",
        position: "HR Manager",
        department: "HR",
        salary: 55000,
      },
      {
        id: "emp4",
        name: "Dave",
        position: "Marketing Lead",
        department: "Marketing",
        salary: 58000,
      },
      {
        id: "emp5",
        name: "Eve",
        position: "Content Strategist",
        department: "Marketing",
        salary: 50000,
      },
    ];
    await db.collection("employees").insertMany(employees);

    console.log("✅ Database seeded successfully!");
  } catch (error) {
    handleError(error, "Error seeding the database");
  }
};
