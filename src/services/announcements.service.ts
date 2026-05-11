import { mockAnnouncements } from "../mocks/announcements.mock";

export async function getAnnouncements() {
  return Promise.resolve(mockAnnouncements);
}
