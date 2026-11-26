import { GradeLevel, GradeLevelLabels } from "@/enums/gradeLevel";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";

type StudentDetailsHeaderProps = {
  name: string;
  gradeLevel: GradeLevel;
  className?: string;
  status?: string;
  setIsOpen: (status: boolean) => void;
  setIsOpenDelete: (status: boolean) => void;
};

export default function StudentDetailsHeader({
  name,
  gradeLevel,
  className,
  status = "Ativa",
  setIsOpen,
  setIsOpenDelete,
}: StudentDetailsHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold text-foreground mb-2">
            {name}
          </h1>
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={
                status === "Ativa"
                  ? "bg-green-50 text-green-700 border-green-200"
                  : "bg-gray-100 text-gray-700 border-gray-200"
              }
            >
              {status}
            </Badge>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground">
              {className || GradeLevelLabels[gradeLevel]}
            </span>
          </div>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => setIsOpen(true)}>Editar Perfil</Button>
          <Button variant="outline" onClick={() => setIsOpenDelete(true)}>
            Excluir
          </Button>
        </div>
      </div>
    </div>
  );
}
