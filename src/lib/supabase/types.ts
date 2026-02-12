export type DayOfWeek = "monday" | "tuesday";

export type RoomPosition =
  | "N1" | "N2" | "N3" | "N4"
  | "W1"
  | "C1" | "C2" | "C3"
  | "T1"
  | "S1" | "S2";

export const ROOM_POSITIONS: RoomPosition[] = [
  "N1", "N2", "N3", "N4",
  "W1",
  "C1", "C2", "C3",
  "T1",
  "S1", "S2",
];

export const POSITION_LABELS: Record<RoomPosition, string> = {
  N1: "North Wall 1",
  N2: "North Wall 2",
  N3: "North Wall 3",
  N4: "North Wall 4",
  W1: "West Wall",
  C1: "Column 1",
  C2: "Column 2",
  C3: "Column 3",
  T1: "Table",
  S1: "South Wall 1",
  S2: "South Wall 2",
};

export interface Cast {
  id: string;
  name: string;
  description: string | null;
  image_path: string | null;
  created_at: string;
}

export interface Student {
  id: string;
  name: string;
  email: string | null;
  active: boolean;
  created_at: string;
}

export interface ScheduleEntry {
  id: string;
  student_id: string;
  cast_id: string | null;
  day: DayOfWeek;
  month: string;
  position: RoomPosition;
  notes: string | null;
  created_at: string;
  student?: Student;
  cast?: Cast;
}

export interface PositionLayout {
  position: RoomPosition;
  x: number;
  y: number;
}

export interface CastGalleryImage {
  id: string;
  cast_id: string;
  image_path: string;
  student_name: string | null;
  description: string | null;
  created_at: string;
  cast?: Cast;
}
