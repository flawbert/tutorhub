import { CheckCircle2 } from "lucide-react";

export function AddStudentFlow() {
  const steps = [
    "Acesse a lista de Turmas",
    "Selecione uma turma",
    "Clique em 'Adicionar Aluno'",
    "Selecione os alunos na lista",
    "Confirme a associação",
  ];

  return (
    <div className="bg-accent/50 border border-border rounded-lg p-6 h-full">
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <CheckCircle2 className="w-5 h-5 text-primary" />
        Como associar alunos às turmas
      </h3>
      <p className="text-sm text-muted-foreground mb-4">
        Siga este fluxo para adicionar alunos cadastrados às turmas:
      </p>
      <ol className="space-y-3">
        {steps.map((step, index) => (
          <li key={index} className="flex items-start gap-3 text-sm">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs shrink-0 font-medium">
              {index + 1}
            </span>
            <span className="text-foreground pt-0.5">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
