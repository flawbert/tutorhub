"use client";

import { Button } from "@/components/ui/button";
import ClassroomStats from "../ClassroomStats";
import ClassroomList from "../ClassroomList";
import { useState } from "react";
import CreateClassroomDialog from "../CreateClassroomDialog";
import { ClassroomResponse } from "@/types/classroom";
import { Plus } from "lucide-react";

type ClassroomContentProps = {
  classrooms: ClassroomResponse[];
};

export function ClassroomContent({ classrooms }: ClassroomContentProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-start gap-4 flex-wrap mb-8">
        <div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">
            Turmas
          </h1>
          <p className="text-muted-foreground">
            Gerencie todas as turmas do reforço escolar
          </p>
        </div>

        <Button
          className="gap-2 cursor-pointer"
          onClick={() => setIsOpen(true)}
        >
          <Plus className="w-4 h-4" />
          Nova Turma
        </Button>
      </div>

      <CreateClassroomDialog isOpen={isOpen} onOpenChange={setIsOpen} />
      <ClassroomStats classrooms={classrooms} />
      <ClassroomList classrooms={classrooms} />
    </div>
  );
}
