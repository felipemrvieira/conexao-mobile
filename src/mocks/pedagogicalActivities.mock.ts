import type { PedagogicalActivity } from "../types/models";

export const mockPedagogicalActivities: PedagogicalActivity[] = [
  {
    id: "pa-1",
    title: "Circuito de movimento e equilibrio",
    classroom: "Infantil 4",
    objective: "Fortalecer coordenacao motora ampla e colaboracao.",
    scheduledFor: "2026-05-13",
    learningField: "Corpo, gestos e movimentos",
    materials: "Arcos, cordas, cones e colchonetes",
    status: "planned",
    evidenceType: "Registro fotografico e observacoes do professor",
  },
  {
    id: "pa-2",
    title: "Atelie de narrativas com elementos naturais",
    classroom: "Infantil 5",
    objective: "Ampliar repertorio oral e autoria nas brincadeiras simbolicas.",
    scheduledFor: "2026-05-14",
    learningField: "Escuta, fala, pensamento e imaginacao",
    materials: "Folhas, sementes, tecidos e miniaturas",
    status: "in-progress",
    evidenceType: "Portifolio da turma e falas das criancas",
  },
];
