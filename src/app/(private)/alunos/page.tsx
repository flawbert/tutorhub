import StudentsList from "@/components/Student/Students";
import { getStudents } from "@/services/student-service";

export default async function AlunosPage() {
  const res = await getStudents();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground mb-2">Alunos</h1>
        <p className="text-muted-foreground">
          Gerencie todos os alunos matriculados no reforço escolar
        </p>
      </div>
      <StudentsList initialStudents={res.data} />
    </div>
  );
}
