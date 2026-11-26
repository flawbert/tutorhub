import {
  ClipboardCheck,
  GraduationCap,
  TrendingUp,
  Users,
} from "lucide-react";
import { StatsCard } from "../StatsCard";
import { ClassroomStatsResponse } from "@/types/classroom";

type StatsProps = {
  stats?: ClassroomStatsResponse;
};

export function Stats({ stats }: StatsProps) {
  const totalStudents = stats?.studentsTotal ?? 127;
  const totalClasses = stats?.classesTotal ?? 8;
  const averageAttendance = stats?.averageAttendance ?? 92;
  const approvalRate = stats?.approvalRate ?? 88;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatsCard
        title="Total de Alunos"
        value={totalStudents}
        icon={Users}
        trend={{ value: "+12% este mês", isPositive: true }}
        iconBgColor="bg-primary"
      />
      <StatsCard
        title="Turmas Ativas"
        value={totalClasses}
        icon={GraduationCap}
        iconBgColor="bg-blue-600"
      />
      <StatsCard
        title="Frequência Média"
        value={`${averageAttendance}%`}
        icon={ClipboardCheck}
        trend={{ value: "+3% esta semana", isPositive: true }}
        iconBgColor="bg-green-600"
      />
      <StatsCard
        title="Taxa de Aprovação"
        value={`${approvalRate}%`}
        icon={TrendingUp}
        trend={{ value: "+5% este semestre", isPositive: true }}
        iconBgColor="bg-amber-600"
      />
    </div>
  );
}
