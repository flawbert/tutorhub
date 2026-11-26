export type EnrolledStudentResponse = {
  enrollmentId: number;
  studentId: number;
  studentName: string;
  cpf: string;
  gradeLevel: string;
  className?: string;
  age?: number;
  parent?: string;
  parentPhone?: string;
  parentEmail?: string;
  attendance?: number;
  performance?: "Excelente" | "Bom" | "Regular" | string;
  status: string;
  enrollmentDate: string;
};
