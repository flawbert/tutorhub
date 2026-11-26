import { mockClassrooms, mockClassroomStats } from "@/mocks/tutorhub-data";
import {
  ClassroomRequest,
  ClassroomResponse,
  ClassroomStatsResponse,
} from "@/types/classroom";
import { api } from "./api";

export async function createClassroom(
  data: ClassroomRequest,
): Promise<ClassroomResponse> {
  try {
    const response = await api.post<ClassroomResponse>("/classroom", data);
    return response.data;
  } catch {
    const newClassroom: ClassroomResponse = {
      id: mockClassrooms.length + 1,
      code: data.name || `Turma ${mockClassrooms.length + 1}`,
      name: data.name || `Turma ${mockClassrooms.length + 1}`,
      teacher: data.teacher || "Prof. Eduardo",
      shift: data.shift,
      startTime: data.startTime,
      endTime: data.endTime,
      schedule: `${data.shift} - ${data.startTime} às ${data.endTime}`,
      students: 0,
      capacity: data.capacity || 20,
      subjects: data.subjects || ["Matemática", "Português"],
      color: "bg-primary",
      description:
        data.description ||
        "Turma de reforço escolar acompanhada pelo TutorHub.",
      startDate: "05/02/2026",
      endDate: "20/12/2026",
      createdAt: new Date().toISOString(),
    };
    mockClassrooms.push(newClassroom);
    return newClassroom;
  }
}

export async function getClassroom(
  id: number,
): Promise<ClassroomResponse | null> {
  try {
    const response = await api.get<ClassroomResponse>(`/classroom/${id}`);
    return response.data;
  } catch {
    return mockClassrooms.find((c) => c.id === id) || null;
  }
}

export async function getAllClassrooms(): Promise<ClassroomResponse[]> {
  try {
    const response = await api.get<ClassroomResponse[]>("/classroom");
    return response.data;
  } catch {
    return mockClassrooms;
  }
}

export async function updateClassroom(
  id: number,
  data: ClassroomRequest,
): Promise<ClassroomResponse> {
  try {
    const response = await api.put<ClassroomResponse>(`/classroom/${id}`, data);
    return response.data;
  } catch {
    const idx = mockClassrooms.findIndex((c) => c.id === id);
    if (idx !== -1) {
      mockClassrooms[idx] = { ...mockClassrooms[idx], ...data };
      return mockClassrooms[idx];
    }
    throw new Error("Turma não encontrada");
  }
}

export async function deleteClassroom(id: number): Promise<void> {
  try {
    await api.delete(`/classroom/${id}`);
  } catch {
    const idx = mockClassrooms.findIndex((c) => c.id === id);
    if (idx !== -1) {
      mockClassrooms.splice(idx, 1);
    }
  }
}

export async function getClassroomStats(): Promise<ClassroomStatsResponse> {
  try {
    const response = await api.get<ClassroomStatsResponse>("/classroom/stats");
    return response.data;
  } catch {
    const totalStudents = mockClassrooms.reduce((acc, c) => acc + c.students, 0);
    return {
      ...mockClassroomStats,
      classesTotal: mockClassrooms.length,
      studentsTotal: totalStudents,
    };
  }
}
