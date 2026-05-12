export type Announcement = {
  id: string;
  title: string;
  summary: string;
  publishedAt: string;
  category: "Institucional" | "Pedagogico" | "Evento";
  audience: string;
  priority: "high" | "medium" | "low";
  author: string;
  ctaLabel?: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  date: string;
  category: string;
  location: string;
  audience: string;
  status: "scheduled" | "confirmed";
  host: string;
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
  arrivalTime: string;
  departureTime: string;
  mealStatus: string;
  napDuration: string;
  pedagogicalNote: string;
};

export type PedagogicalActivity = {
  id: string;
  title: string;
  classroom: string;
  objective: string;
  scheduledFor: string;
  learningField: string;
  materials: string;
  status: "planned" | "in-progress" | "completed";
  evidenceType: string;
};

export type GalleryAlbum = {
  id: string;
  title: string;
  itemCount: number;
  publishedAt: string;
  classroom: string;
  visibility: string;
  coverHighlight: string;
};

export type StudentProfile = {
  id: string;
  name: string;
  age: number;
  classroom: string;
  guardianName: string;
  birthDate: string;
  guardianRelation: string;
  allergies: string;
  pickupContact: string;
  avatarAccent?: "yellow" | "blue" | "orange";
  guardians: Array<{
    name: string;
    relation: string;
    phone: string;
  }>;
  authorizedPickupContacts: Array<{
    name: string;
    relation: string;
    type?: "family" | "transport";
  }>;
  documentsSummary: string;
  academicSummary: string;
};

export type SchoolInfo = {
  id: string;
  address: string;
  contactPhone: string;
  contactEmail: string;
  officeHours: string;
  notes: string;
  coordinatorName: string;
  whatsApp: string;
  instagram: string;
  pedagogicalApproach: string;
};
