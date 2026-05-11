import { mockDailyReports } from "../mocks/dailyReports.mock";

export async function getDailyReports() {
  return Promise.resolve(mockDailyReports);
}
