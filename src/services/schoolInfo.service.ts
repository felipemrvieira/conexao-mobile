import { mockSchoolInfo } from "../mocks/schoolInfo.mock";

export async function getSchoolInfo() {
  return Promise.resolve(mockSchoolInfo);
}
