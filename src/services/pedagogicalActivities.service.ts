import { mockPedagogicalActivities } from "../mocks/pedagogicalActivities.mock";

export async function getPedagogicalActivities() {
  return Promise.resolve(mockPedagogicalActivities);
}
