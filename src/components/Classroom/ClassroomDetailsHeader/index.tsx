import { Button } from "@/components/ui/button";
import { BookOpen, ClipboardCheck, UserPlus } from "lucide-react";
import Link from "next/link";

type ClassroomDetailsHeaderProps = {
  name: string;
  description?: string;
  color?: string;
  classroomId: number;
  onOpenChange: (open: boolean) => void;
};

export default function ClassroomDetailsHeader({
  name,
  description,
  color = "bg-primary",
  onOpenChange,
  classroomId,
}: ClassroomDetailsHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <div
            className={`w-16 h-16 ${color} rounded-lg flex items-center justify-center shrink-0`}
          >
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-foreground mb-1">
              {name}
            </h1>
            <p className="text-muted-foreground">
              {description ||
                "Turma focada em reforço de matemática e português."}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Link href={`/frequencia?turma=${classroomId}`}>
            <Button variant="outline" className="gap-2">
              <ClipboardCheck className="w-4 h-4" />
              Frequência
            </Button>
          </Link>
          <Button className="gap-2" onClick={() => onOpenChange(true)}>
            <UserPlus className="w-4 h-4" />
            Adicionar Aluno
          </Button>
        </div>
      </div>
    </div>
  );
}
