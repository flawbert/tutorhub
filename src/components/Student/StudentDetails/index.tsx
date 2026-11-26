"use client";

import { StudentResponse } from "@/types/student";
import StudentAcademicInfo from "../StudentAcademicInfo";
import StudentDetailsHeader from "../StudentDetailsHeader";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import StudentAvatarInfo from "../StudentAvatarInfo";
import StudentContact from "../StudentContact";
import { formatDate } from "@/utils/date";
import { useState } from "react";
import StudentEditDialog from "../StudentEditDialog";
import StudentDeleteDialog from "../StudentDeleteDialog";

type StudentDetailsProps = {
  student: StudentResponse;
};

export default function StudentDetails({ student }: StudentDetailsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenDelete, setIsOpenDelete] = useState(false);

  return (
    <div>
      {isOpen && (
        <StudentEditDialog
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          student={student}
        />
      )}

      {isOpenDelete && (
        <StudentDeleteDialog
          isOpen={isOpenDelete}
          onOpenChange={setIsOpenDelete}
          student={student}
        />
      )}

      <Link href="/alunos">
        <Button variant="ghost" className="gap-2 mb-6">
          <ArrowLeft className="w-4 h-4" />
          Voltar para Alunos
        </Button>
      </Link>

      <StudentDetailsHeader
        name={student.name}
        gradeLevel={student.gradeLevel}
        className={student.className}
        status={student.status}
        setIsOpen={setIsOpen}
        setIsOpenDelete={setIsOpenDelete}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <StudentAvatarInfo
            birthDate={student.birthDate}
            name={student.name}
            createdAt={formatDate(student.createdAt)}
            gradeLevel={student.gradeLevel}
            className={student.className}
          />
          <StudentContact
            responsibleName={student.responsibleName}
            responsiblePhone={student.responsiblePhone}
            responsibleEmail={student.responsibleEmail}
            address={student.address}
          />
        </div>

        <StudentAcademicInfo
          attendance={student.attendance}
          grades={student.grades}
          achievements={student.achievements}
        />
      </div>
    </div>
  );
}
