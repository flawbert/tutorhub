"use client";

import { BookOpen, Clock, Users } from "lucide-react";
import { Card } from "../../ui/card";
import { ClassroomResponse } from "@/types/classroom";

type StatCardProps = {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
};

function StatCard({ title, value, icon, color }: StatCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <p className="text-3xl font-semibold">{value}</p>
        </div>
        <div
          className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center`}
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}

type ClassroomStatsProps = {
  classrooms?: ClassroomResponse[];
};

export default function ClassroomStats({ classrooms = [] }: ClassroomStatsProps) {
  const totalClasses = classrooms.length;
  const totalStudents = classrooms.reduce((acc, c) => acc + (c.students || 0), 0);
  const totalCapacity = classrooms.reduce(
    (acc, c) => acc + (c.capacity || 20),
    0,
  );
  const occupancy =
    totalCapacity > 0 ? Math.round((totalStudents / totalCapacity) * 100) : 87;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <StatCard
        title="Total de Turmas"
        value={totalClasses}
        icon={<BookOpen className="w-6 h-6 text-white" />}
        color="bg-primary"
      />

      <StatCard
        title="Total de Alunos"
        value={totalStudents}
        icon={<Users className="w-6 h-6 text-white" />}
        color="bg-blue-600"
      />

      <StatCard
        title="Taxa de Ocupação"
        value={`${occupancy}%`}
        icon={<Clock className="w-6 h-6 text-white" />}
        color="bg-green-600"
      />
    </div>
  );
}
