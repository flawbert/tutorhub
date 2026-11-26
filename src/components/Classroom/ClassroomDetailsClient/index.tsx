"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ClassroomResponse } from "@/types/classroom";
import { EnrolledStudentResponse } from "@/types/enrollment";
import ClassroomDetailsHeader from "../ClassroomDetailsHeader";
import ClassroomDetailsStats from "../ClassroomDetailsStats";
import ClassroomDialog from "../ClassroomDialog";
import ClassroomStudentsList from "../ClassroomStudentsList";

type Props = {
  classroom: ClassroomResponse;
  students: EnrolledStudentResponse[];
};

export default function ClassroomDetailsClient({ classroom, students }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const capacity = classroom.capacity || 20;
  const studentCount = classroom.students ?? students.length;
  const occupancyRate = Math.round((studentCount / capacity) * 100);
  const schedule =
    classroom.schedule ||
    (classroom.endTime
      ? `${classroom.shift} - ${classroom.startTime} às ${classroom.endTime}`
      : classroom.startTime);
  const period =
    classroom.startDate && classroom.endDate
      ? `${classroom.startDate} - ${classroom.endDate}`
      : "05/02/2026 - 20/12/2026";
  const subjects = classroom.subjects || ["Matemática", "Português"];
  const description =
    classroom.description ||
    "Turma focada em reforço pedagógico personalizado.";
  const averageAttendance =
    students.length > 0
      ? Math.round(
          students.reduce((acc, s) => acc + (s.attendance ?? 90), 0) /
            students.length,
        )
      : 90;

  return (
    <>
      <Button
        variant="ghost"
        className="mb-4 gap-2"
        onClick={() => router.push("/turmas")}
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar para Turmas
      </Button>

      <ClassroomDetailsHeader
        name={classroom.name || classroom.code}
        description={description}
        color={classroom.color}
        onOpenChange={setIsOpen}
        classroomId={classroom.id}
      />

      <ClassroomDetailsStats
        capacity={capacity}
        studentsNumber={studentCount}
        averageAttendance={averageAttendance}
        schedule={schedule}
        period={period}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Informações da Turma</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Professor(a)</p>
              <p className="font-medium">
                {classroom.teacher || "Prof. Eduardo"}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Horário</p>
              <p className="font-medium">{schedule}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Taxa de Ocupação
              </p>
              <p className="font-medium">{occupancyRate}%</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <h3 className="font-semibold mb-4">Disciplinas</h3>
          <div className="flex flex-wrap gap-2">
            {subjects.map((subject, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-sm py-2 px-4"
              >
                {subject}
              </Badge>
            ))}
          </div>
          <div className="mt-6">
            <p className="text-sm text-muted-foreground mb-2">Descrição</p>
            <p className="text-sm">{description}</p>
          </div>
        </Card>
      </div>

      <ClassroomDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        selectedClass={classroom}
      />

      <ClassroomStudentsList students={students} classroomId={classroom.id} />
    </>
  );
}
