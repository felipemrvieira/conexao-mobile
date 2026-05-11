import type { StudentProfile } from "../types/models";

export const mockStudents: StudentProfile[] = [
  {
    id: "stu-1",
    name: "Lia",
    age: 4,
    classroom: "Infantil 4",
    guardianName: "Marina Oliveira",
    birthDate: "2021-02-18",
    guardianRelation: "Mae",
    allergies: "Nenhuma informada",
    pickupContact: "Rafael Oliveira",
  },
  {
    id: "stu-2",
    name: "Theo",
    age: 5,
    classroom: "Infantil 5",
    guardianName: "Camila Santos",
    birthDate: "2020-09-02",
    guardianRelation: "Mae",
    allergies: "Sensibilidade a corante artificial",
    pickupContact: "Bruno Santos",
  },
];
