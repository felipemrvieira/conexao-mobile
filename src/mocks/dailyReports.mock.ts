import type { DailyReport } from "../types/models";

export const mockDailyReports: DailyReport[] = [
  {
    id: "dr-1",
    studentId: "stu-1",
    studentName: "Lia",
    date: "2026-05-11",
    meals: "Almoco completo e fruta no lanche.",
    nap: "Descanso de 1h20 com boa recuperacao.",
    mood: "Participativa e curiosa nas propostas da turma.",
    highlight: "Explorou cores e texturas em atividade coletiva.",
    arrivalTime: "07:24",
    departureTime: "17:08",
    mealStatus: "Aceitacao boa nas principais refeicoes.",
    napDuration: "1h20",
    pedagogicalNote: "Demonstrou iniciativa ao propor combinacoes de materiais e verbalizou preferencias para o grupo.",
  },
  {
    id: "dr-2",
    studentId: "stu-2",
    studentName: "Theo",
    date: "2026-05-10",
    meals: "Almoco parcial, refez o lanche da tarde.",
    nap: "Descanso curto de 45 minutos.",
    mood: "Afetuoso e mais observador no inicio da manha.",
    highlight: "Participou da roda de historia e compartilhou lembrancas da familia.",
    arrivalTime: "08:02",
    departureTime: "16:41",
    mealStatus: "Precisou de incentivo na refeicao principal.",
    napDuration: "45min",
    pedagogicalNote: "Mostrou seguranca crescente nas interacoes em duplas e acompanhou bem a sequencia da proposta.",
  },
];
