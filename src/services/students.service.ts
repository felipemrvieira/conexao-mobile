import { mockStudents } from "../mocks/students.mock";

export async function getStudents() {
  return Promise.resolve(mockStudents);
}
