export type DocumentType = "NATIONAL_ID" | "PASSPORT" | "DRIVING_LICENSE" | "RESIDENCE_CARD" | "OTHER";
export type RoomStatus = "AVAILABLE" | "OCCUPIED" | "MAINTENANCE";
export type RoomType = "SINGLE" | "DOUBLE" | "TRIPLE" | "SUITE" | "OTHER";
export type StayStatus = "RESERVED" | "ACTIVE" | "COMPLETED" | "CANCELLED";

export type MaritalStatus = "SINGLE" | "MARRIED" | "DIVORCED" | "WIDOWED";

export interface Client {
  _id: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
  placeOfBirth?: string;
  nationality?: string;
  phone?: string;
  address?: string;
  maritalStatus?: MaritalStatus;
  profession?: string;
  wilaya?: string;
  commune?: string;
  documentType: DocumentType;
  documentNumber: string;
  documentIssueDate?: string;
  documentIssuePlace?: string;
  documentImageUrl?: string;
  familyBookNumber?: string;
  familyBookImageUrl?: string;
  isForeign?: boolean;
  foreignAddress?: string;
  entryPointToAlgeria?: string;
  passportIssueDate?: string;
  passportExpiryDate?: string;
  passportIssueAuthority?: string;
  residenceCardNumber?: string;
  residenceCardIssueDate?: string;
  residenceCardExpiryDate?: string;
  residenceCardAuthority?: string;
  visaNumber?: string;
  visaIssueDate?: string;
  visaExpiryDate?: string;
  visaConsulate?: string;
  visaValidityPeriod?: string;
  visitReason?: string;
  visitPlace?: string;
  entryDateToAlgeria?: string;
  isBlacklisted?: boolean;
  blacklistReason?: string;
  blacklistedAt?: string;
  staysCount?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Room {
  _id: string;
  roomNumber: string;
  name?: string;
  floor?: number;
  type: RoomType;
  capacity: number;
  status: RoomStatus;
  description?: string;
  currentStay?: Stay | null;
  createdAt: string;
  updatedAt: string;
}

export interface Stay {
  _id: string;
  clientId: Client | string;
  roomId: Room | string;
  checkIn: string;
  expectedCheckOut: string;
  actualCheckOut?: string;
  status: StayStatus;
  childrenUnder15?: string;
  visaNumber?: string;
  entryDateToAlgeria?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Paginated<T> {
  data: T[];
  meta: { total: number; page: number; limit: number; pages: number };
}

export interface DashboardData {
  totalClients: number;
  rooms: { available: number; occupied: number; maintenance: number };
  activeStays: number;
  todaysCheckIns: number;
  todaysCheckOuts: number;
  recentClients: Client[];
  recentStays: Stay[];
}
