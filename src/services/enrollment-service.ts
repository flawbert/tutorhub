import {
  mockAvailableStudents,
  mockClassrooms,
  mockEnrolledStudents,
} from "@/mocks/tutorhub-data";
import { EnrolledStudentResponse } from "@/types/enrollment";
import { calculateAge } from "@/utils/calculateAge";
import { GradeLevelLabels } from "@/enums/gradeLevel";
import { api } from "./api";

export async function bulkRegistration(
  classroomId: number,
  studentIds: number[],
) {
  try {
    const response = await api.post("/enrollment/bulk", {
      classroomId,
      studentIds,
    });
    return response.data;
  } catch {
    const targetClass = mockClassrooms.find((c) => c.id === classroomId);
    const added = mockAvailableStudents.filter((s) => studentIds.includes(s.id));

    added.forEach((student) => {
      mockEnrolledStudents.push({
        enrollmentId: Date.now() + student.id,
        studentId: student.id,
        studentName: student.name,
        cpf: student.cpf,
        gradeLevel: GradeLevelLabels[student.gradeLevel],
        className: targetClass?.name || targetClass?.code,
        age: calculateAge(student.birthDate),
        parent: student.responsibleName,
        parentPhone: student.responsiblePhone,
        parentEmail: student.responsibleEmail,
        attendance: 100,
        performance: "Bom",
        status: "Ativa",
        enrollmentDate: new Date().toISOString(),
      });
    });

    if (targetClass) {
      targetClass.students += added.length;
    }

    return { added: added.length };
  }
}

export async function getStudentsByClassroom(
  classroomId?: number,
): Promise<EnrolledStudentResponse[]> {
  if (classroomId) {
    try {
      const response = await api.get<EnrolledStudentResponse[]>(
        `/enrollment/classroom/${classroomId}`,
      );
      return response.data;
    } catch {
      const targetClass = mockClassrooms.find((c) => c.id === classroomId);
      if (targetClass) {
        const byClass = mockEnrolledStudents.filter(
          (s) => s.className === (targetClass.name || targetClass.code),
        );
        if (byClass.length > 0) return byClass;
      }
      return mockEnrolledStudents.slice(0, 6);
    }
  }

  return mockEnrolledStudents;
}

export async function unregister(data: {
  studentId: number;
  classroomId: number;
}): Promise<void> {
  try {
    await api.delete("/enrollment", { data });
  } catch {
    const idx = mockEnrolledStudents.findIndex(
      (s) => s.studentId === data.studentId,
    );
    if (idx !== -1) {
      mockEnrolledStudents.splice(idx, 1);
    }
  }
}
