import { Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import StudentAttendance from "../StudentAttendance";
import StudentGrades from "../StudentGrades";
import { StudentAchievementItem, StudentGradeItem } from "@/types/student";

const defaultAchievements: StudentAchievementItem[] = [
  { title: "Melhor Aluno do Mês", date: "Fevereiro 2026" },
  { title: "100% de Presença", date: "Janeiro 2026" },
];

type StudentAcademicInfoProps = {
  attendance?: number;
  grades?: StudentGradeItem[];
  achievements?: StudentAchievementItem[];
};

export default function StudentAcademicInfo({
  attendance = 95,
  grades,
  achievements,
}: StudentAcademicInfoProps) {
  const achievementList =
    achievements !== undefined ? achievements : defaultAchievements;

  return (
    <div className="lg:col-span-2 space-y-6">
      <StudentAttendance attendance={attendance} />

      <StudentGrades grades={grades} />

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Conquistas</h3>
        {achievementList.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Nenhuma conquista registrada ainda.
          </p>
        ) : (
          <div className="space-y-3">
            {achievementList.map((achievement, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-accent rounded-lg"
              >
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-medium text-sm">{achievement.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {achievement.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
