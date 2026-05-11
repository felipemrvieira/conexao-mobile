import { mockCalendarEvents } from "../mocks/calendar.mock";

export async function getCalendarEvents() {
  return Promise.resolve(mockCalendarEvents);
}
