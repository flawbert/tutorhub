import { StudentRequest } from "@/app/schemas/studentSchema";
import { GradeLevelLabels } from "@/enums/gradeLevel";
import { mockAvailableStudents, mockStudents } from "@/mocks/tutorhub-data";
import { StudentResponse } from "@/types/student";
import { api } from "./api";

export async function createStudent(data: StudentRequest) {
  try {
    return await api.post<StudentResponse>("/students", data);
  } catch {
    const newStudent: StudentResponse = {
      id: Date.now(),
      ...data,
      className: GradeLevelLabels[data.gradeLevel],
      status: "Ativa",
      attendance: 100,
      grades: [],
      achievements: [],
      createdAt: new Date().toISOString(),
    };
    mockStudents.unshift(newStudent);
    mockAvailableStudents.unshift({ ...newStudent, status: "Disponível" });
    return { data: newStudent };
  }
}

export async function getStudents(): Promise<{ data: StudentResponse[] }> {
  try {
    return await api.get<StudentResponse[]>("/students");
  } catch {
    return { data: mockStudents };
  }
}

export async function getStudent(id: number): Promise<{ data: StudentResponse }> {
  try {
    return await api.get<StudentResponse>(`/students/${id}`);
  } catch {
    const found =
      mockStudents.find((s) => s.id === id) ||
      mockAvailableStudents.find((s) => s.id === id) ||
      mockStudents[0];
    return { data: found };
  }
}

export async function updateStudent(id: string, data: StudentRequest) {
  try {
    const response = await api.put<StudentResponse>(`/students/${id}`, data);
    return response.data;
  } catch {
    const index = mockStudents.findIndex((s) => s.id === Number(id));
    if (index !== -1) {
      mockStudents[index] = {
        ...mockStudents[index],
        ...data,
        className: GradeLevelLabels[data.gradeLevel],
      };
      return mockStudents[index];
    }
    return null;
  }
}

export async function deleteStudent(id: number) {
  try {
    await api.delete(`/students/${id}`);
  } catch {
    const index = mockStudents.findIndex((s) => s.id === id);
    if (index !== -1) {
      mockStudents.splice(index, 1);
    }
  }
}

export async function getStudentsThatDontInThisClassroom(classroomId: number) {
  try {
    const response = await api.get<StudentResponse[]>(
      `/students/not-enrolled/${classroomId}`,
    );
    return response.data;
  } catch {
    return mockAvailableStudents;
  }
}

export async function getStudentsThatInThisClassroom(classroomId: number) {
  try {
    const response = await api.get<StudentResponse[]>(
      `/students/enrolled/${classroomId}`,
    );
    return response.data;
  } catch {
    return mockStudents.slice(0, 6);
  }
}
