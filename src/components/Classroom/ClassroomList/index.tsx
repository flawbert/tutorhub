"use client";

import { Clock, Eye, UserPlus, Trash } from "lucide-react";
import { Card } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import ClassroomDialog from "../ClassroomDialog";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ClassroomResponse } from "@/types/classroom";
import { deleteClassroom } from "@/services/classroom-service";
import { toast } from "sonner";

type ClassroomListProps = {
  classrooms: ClassroomResponse[];
};

export default function ClassroomList({ classrooms }: ClassroomListProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<ClassroomResponse | null>(
    null,
  );
  const router = useRouter();

  function handleOpenDialog(classItem: ClassroomResponse) {
    setSelectedClass(classItem);
    setIsOpen(true);
  }

  function handleOpenDetails(classId: number) {
    router.push(`/turmas/${classId}`);
  }

  async function handleDelete(classId: number) {
    if (!confirm("Tem certeza que deseja excluir esta turma?")) return;

    try {
      await deleteClassroom(classId);
      toast.success("Turma excluída com sucesso!");
      router.refresh();
    } catch {
      toast.error("Erro ao excluir turma.");
    }
  }

  if (!classrooms.length) {
    return (
      <Card className="p-8 text-center text-muted-foreground">
        Nenhuma turma encontrada
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {classrooms.map((classItem) => {
        const capacity = classItem.capacity || 20;
        const occupancyRate = Math.min(
          100,
          (classItem.students / capacity) * 100,
        );
        const hasSpace = classItem.students < capacity;
        const displayName = classItem.name || classItem.code;
        const subtitle = classItem.teacher || classItem.shift;
        const scheduleText =
          classItem.schedule ||
          (classItem.endTime
            ? `${classItem.shift} - ${classItem.startTime} às ${classItem.endTime}`
            : classItem.startTime);
        const subjects = classItem.subjects || ["Matemática", "Português"];
        const dotColor = classItem.color || "bg-primary";

        return (
          <Card
            key={classItem.id}
            className="p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold mb-1">{displayName}</h3>
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${dotColor}`} />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(classItem.id)}
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  title="Excluir turma"
                >
                  <Trash className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                <span className="text-muted-foreground">{scheduleText}</span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Alunos</span>
                  <span className="font-medium">
                    {classItem.students}/{capacity}
                  </span>
                </div>
                <Progress value={occupancyRate} className="h-2" />
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  Disciplinas
                </p>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((subject, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {subject}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 gap-2"
                  onClick={() => handleOpenDetails(classItem.id)}
                >
                  <Eye className="w-4 h-4" />
                  Ver Detalhes
                </Button>
                <Button
                  className="flex-1 gap-2"
                  onClick={() => handleOpenDialog(classItem)}
                  disabled={!hasSpace}
                >
                  <UserPlus className="w-4 h-4" />
                  {hasSpace ? "Adicionar" : "Cheia"}
                </Button>
              </div>
            </div>
          </Card>
        );
      })}
      <ClassroomDialog
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        selectedClass={selectedClass}
      />
    </div>
  );
}
