import type { CalendarEvent } from "../types/models";

export const mockCalendarEvents: CalendarEvent[] = [
  {
    id: "cal-1",
    title: "Visita ao jardim sensorial",
    date: "2026-05-12T13:30:00.000Z",
    category: "Experiencia pedagogica",
    location: "Espaco externo da escola",
    audience: "Infantil 4 e Infantil 5",
    status: "confirmed",
    host: "Professoras da manha",
  },
  {
    id: "cal-2",
    title: "Entrega de registros do desenvolvimento",
    date: "2026-05-15T16:00:00.000Z",
    category: "Comunicacao com familias",
    location: "Sala multiuso",
    audience: "Familias agendadas",
    status: "scheduled",
    host: "Coordenacao pedagogica",
  },
  {
    id: "cal-3",
    title: "Vivencia musical com instrumentos nao estruturados",
    date: "2026-05-18T09:30:00.000Z",
    category: "Atividade de turma",
    location: "Atelie de descobertas",
    audience: "Infantil 3",
    status: "confirmed",
    host: "Equipe de arte e movimento",
  },
];
