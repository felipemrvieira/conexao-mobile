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
    avatarAccent: "yellow",
    guardians: [
      {
        name: "Marina Oliveira",
        relation: "Mae",
        phone: "(81) 98888-1001",
      },
      {
        name: "Rafael Oliveira",
        relation: "Pai",
        phone: "(81) 98888-1002",
      },
    ],
    authorizedPickupContacts: [
      {
        name: "Sonia Oliveira",
        relation: "Avo materna",
        type: "family",
      },
      {
        name: "Paulo Oliveira",
        relation: "Avo materno",
        type: "family",
      },
      {
        name: "Transporte Sol Nascente",
        relation: "Escolar autorizado",
        type: "transport",
      },
    ],
    documentsSummary: "Carteira de vacinação, certidão e ficha de saúde em dia.",
    academicSummary: "Relatorios descritivos e registros de desenvolvimento atualizados bimestralmente.",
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
    avatarAccent: "blue",
    guardians: [
      {
        name: "Camila Santos",
        relation: "Mae",
        phone: "(81) 98888-2001",
      },
      {
        name: "Bruno Santos",
        relation: "Pai",
        phone: "(81) 98888-2002",
      },
    ],
    authorizedPickupContacts: [
      {
        name: "Luciana Santos",
        relation: "Tia",
        type: "family",
      },
      {
        name: "Carlos Santos",
        relation: "Avo paterno",
        type: "family",
      },
    ],
    documentsSummary: "Documentacao principal validada e anexos medicos atualizados.",
    academicSummary: "Histórico pedagógico organizado com devolutivas compartilhadas com a família.",
  },
];
