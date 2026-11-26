import { GradeLevel } from "@/enums/gradeLevel";

export interface StudentGradeItem {
  subject: string;
  grade: number;
  progress: number;
}

export interface StudentAchievementItem {
  title: string;
  date: string;
}

export interface StudentResponse {
  id: number;
  name: string;
  cpf: string;
  birthDate: string;
  responsibleName: string;
  responsibleCpf: string;
  responsiblePhone: string;
  responsibleEmail?: string;
  gradeLevel: GradeLevel;
  className?: string;
  status?: "Ativa" | "Inativa" | "Disponível";
  attendance?: number;
  notes?: string;
  grades?: StudentGradeItem[];
  achievements?: StudentAchievementItem[];
  address: {
    street: string;
    number: string;
    city: string;
  };
  createdAt: string;
}
