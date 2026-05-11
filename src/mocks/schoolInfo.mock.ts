import type { SchoolInfo } from "../types/models";

export const mockSchoolInfo: SchoolInfo = {
  id: "school-info-1",
  address: "Rua das Mangueiras, 120 - Recife, PE",
  contactPhone: "(81) 99999-0000",
  contactEmail: "contato@escola.exemplo",
  officeHours: "Seg a Sex, das 7h as 18h",
  notes:
    "Informacoes mockadas para validar a estrutura da central da escola antes da API real.",
};
