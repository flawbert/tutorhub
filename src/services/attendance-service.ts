import { mockAttendanceRecords } from "@/mocks/tutorhub-data";
import { AttendanceRequest, AttendanceResponse } from "@/types/attendance";
import { api } from "./api";

export async function saveAttendance(
  classroomId: number,
  data: AttendanceRequest[],
): Promise<AttendanceResponse[]> {
  try {
    const res = await api.post<AttendanceResponse[]>(
      `/attendance/${classroomId}`,
      data,
    );
    return res.data;
  } catch {
    data.forEach((item) => {
      const record = mockAttendanceRecords.find(
        (r) => r.enrollmentId === item.enrollmentId,
      );
      if (record) {
        record.status = item.status;
      }
    });
    return mockAttendanceRecords;
  }
}

export async function getAttendanceForDate(
  classroomId?: number,
  date: Date = new Date(),
): Promise<AttendanceResponse[]> {
  if (classroomId) {
    try {
      const iso = date.toISOString();
      const res = await api.get<AttendanceResponse[]>(
        `/attendance/${classroomId}?date=${iso}`,
      );
      return res.data;
    } catch {
      return mockAttendanceRecords;
    }
  }
  return mockAttendanceRecords;
}
