import { gql } from "apollo-server";

export const typeDefs = gql`
  type Employee {
    id: ID!
    name: String!
    position: String!
    department: String!
    salary: Float!
  }

  type Department {
    id: ID!
    name: String!
    floor: Int!
  }

  type Query {
    # Employee Queries
    getAllEmployees: [Employee!]!
    getEmployeeDetails(id: ID!): Employee
    getEmployeesByDepartment(department: String!): [Employee!]!

    # Department Queries
    getAllDepartments: [Department!]!
    getDepartmentById(id: ID!): Department
  }

  type Mutation {
    # Employee Mutations
    addEmployee(
      name: String!
      position: String!
      department: String!
      salary: Float!
    ): Employee!

    # Department Mutations
    addDepartment(name: String!, floor: Int!): Department!
  }
`;
