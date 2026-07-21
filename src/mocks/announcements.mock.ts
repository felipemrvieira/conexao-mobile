import type { Announcement } from "../types/models";

export const mockAnnouncements: Announcement[] = [
  {
    id: "ann-1",
    title: "Reunião com famílias na sexta-feira",
    summary: "Encontro de alinhamento sobre rotina, projetos e calendario do mes.",
    publishedAt: "2026-05-10T09:00:00.000Z",
    category: "Institucional",
    audience: "Famílias do Infantil 2 ao Infantil 5",
    priority: "high",
    author: "Coordenação pedagógica",
    ctaLabel: "Confirmar presenca",
  },
  {
    id: "ann-2",
    title: "Semana da leitura com atividades especiais",
    summary: "As turmas terao rodas de leitura, contacao de historias e registro fotografico.",
    publishedAt: "2026-05-08T14:30:00.000Z",
    category: "Pedagogico",
    audience: "Todas as famílias",
    priority: "medium",
    author: "Equipe pedagogica",
    ctaLabel: "Ver programacao",
  },
  {
    id: "ann-3",
    title: "Mostra de experiencias da turma sera aberta no fim do mes",
    summary: "A escola prepara uma exposição com registros de projetos, falas das crianças e produções coletivas.",
    publishedAt: "2026-05-06T11:00:00.000Z",
    category: "Evento",
    audience: "Famílias e convidados",
    priority: "low",
    author: "Secretaria escolar",
  },
];
