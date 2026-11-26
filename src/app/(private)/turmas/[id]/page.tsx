import ClassroomDetailsClient from "@/components/Classroom/ClassroomDetailsClient";
import { Button } from "@/components/ui/button";
import { getClassroom } from "@/services/classroom-service";
import { getStudentsByClassroom } from "@/services/enrollment-service";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ClassroomDetailPage({ params }: Props) {
  const { id } = await params;
  const classroomId = Number(id);

  const [classroom, students] = await Promise.all([
    getClassroom(classroomId),
    getStudentsByClassroom(classroomId),
  ]);

  if (!classroom) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold mb-4">Turma não encontrada</h2>
        <Link href="/turmas">
          <Button>Voltar para Turmas</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <ClassroomDetailsClient classroom={classroom} students={students} />
    </div>
  );
}
