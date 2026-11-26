export interface ClassroomRequest {
  name?: string;
  teacher?: string;
  capacity?: number;
  subjects?: string[];
  description?: string;
  shift: string;
  startTime: string;
  endTime: string;
}

export interface ClassroomResponse extends ClassroomRequest {
  id: number;
  students: number;
  code: string;
  schedule?: string;
  color?: string;
  startDate?: string;
  endDate?: string;
  createdAt: string;
}

export interface ClassroomStatsResponse {
  studentsTotal: number;
  classesTotal: number;
  occupancyRate?: number;
  averageAttendance?: number;
  approvalRate?: number;
}
