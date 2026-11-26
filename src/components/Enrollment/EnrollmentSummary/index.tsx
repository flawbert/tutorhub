"use client";

import { StudentRequest } from "@/app/schemas/studentSchema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GradeLevelLabels } from "@/enums/gradeLevel";
import { calculateAge } from "@/utils/calculateAge";
import { Save } from "lucide-react";
import { useRouter } from "next/navigation";

type EnrollmentSummaryProps = {
  data: Partial<StudentRequest>;
  isSubmitting?: boolean;
};

export default function EnrollmentSummary({
  data,
  isSubmitting = false,
}: EnrollmentSummaryProps) {
  const router = useRouter();
  const age = data.birthDate ? calculateAge(data.birthDate) : null;

  return (
    <div className="lg:col-span-1">
      <Card className="p-6 sticky top-8">
        <h3 className="font-semibold mb-4">Resumo do Cadastro</h3>
        <div className="space-y-3 mb-6">
          <div>
            <p className="text-xs text-muted-foreground">Aluno</p>
            <p className="font-medium">{data.name || "Não informado"}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Idade / Série</p>
            <p className="font-medium">
              {age !== null && !isNaN(age) ? `${age} anos` : "Idade não informada"}
              {data.gradeLevel ? ` • ${GradeLevelLabels[data.gradeLevel]}` : ""}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Responsável</p>
            <p className="font-medium">
              {data.responsibleName || "Não informado"}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Contato</p>
            <p className="font-medium text-sm">
              {data.responsiblePhone || "Não informado"}
            </p>
          </div>
        </div>

        <div className="bg-accent p-4 rounded-lg mb-4">
          <p className="text-sm text-muted-foreground">
            ℹ️ Após cadastrar, você poderá associar o aluno a uma turma pela
            página de Turmas.
          </p>
        </div>

        <div className="border-t pt-4 space-y-3">
          <Button
            type="submit"
            className="w-full gap-2 cursor-pointer"
            form="enrollment-form"
            disabled={isSubmitting}
          >
            <Save className="w-4 h-4" />
            {isSubmitting ? "Cadastrando..." : "Cadastrar Aluno"}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="w-full cursor-pointer"
            onClick={() => router.push("/alunos")}
          >
            Cancelar
          </Button>
        </div>
      </Card>
    </div>
  );
}
