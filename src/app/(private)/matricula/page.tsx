import EnrollmentForm from "@/components/Enrollment/EnrollmentForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function MatriculaPage() {
  return (
    <div>
      <div className="mb-8">
        <Link href="/alunos">
          <Button variant="ghost" className="gap-2 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
        </Link>
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          Cadastrar Novo Aluno
        </h1>
        <p className="text-muted-foreground">
          Preencha os dados para cadastrar um novo aluno no sistema
        </p>
      </div>

      <EnrollmentForm />
    </div>
  );
}
