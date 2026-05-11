export type Announcement = {
  id: string;
  title: string;
  summary: string;
  publishedAt: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  date: string;
  category: string;
};

export type DailyReport = {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  meals: string;
  nap: string;
  mood: string;
  highlight: string;
};

export type PedagogicalActivity = {
  id: string;
  title: string;
  classroom: string;
  objective: string;
  scheduledFor: string;
};

export type GalleryAlbum = {
  id: string;
  title: string;
  itemCount: number;
  publishedAt: string;
};

export type StudentProfile = {
  id: string;
  name: string;
  age: number;
  classroom: string;
  guardianName: string;
};

export type SchoolInfo = {
  id: string;
  address: string;
  contactPhone: string;
  contactEmail: string;
  officeHours: string;
  notes: string;
};
