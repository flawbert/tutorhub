"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye, Mail, Phone, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import { EnrolledStudentResponse } from "@/types/enrollment";
import { unregister } from "@/services/enrollment-service";
import { toast } from "sonner";

type Props = {
  students: EnrolledStudentResponse[];
  classroomId: number;
};

export default function ClassroomStudentsList({
  students,
  classroomId,
}: Props) {
  const router = useRouter();

  function getInitials(name: string) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  }

  function getPerformanceBadge(performance?: string, status?: string) {
    switch (performance) {
      case "Excelente":
        return <Badge className="bg-green-100 text-green-700">Excelente</Badge>;
      case "Bom":
        return <Badge className="bg-blue-100 text-blue-700">Bom</Badge>;
      case "Regular":
        return (
          <Badge className="bg-yellow-100 text-yellow-700">Regular</Badge>
        );
      default:
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700">
            {status || "Ativa"}
          </Badge>
        );
    }
  }

  async function handleRemove(studentId: number) {
    if (!confirm("Remover este aluno da turma?")) return;
    try {
      await unregister({ studentId, classroomId });
      toast.success("Aluno removido da turma.");
      router.refresh();
    } catch {
      toast.error("Erro ao remover aluno.");
    }
  }

  function handleViewDetails(studentId: number) {
    router.push(`/alunos/${studentId}`);
  }

  if (!students.length) {
    return (
      <Card className="p-6">
        <p className="text-muted-foreground text-center py-8">
          Nenhum aluno matriculado nesta turma.
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold">Alunos Matriculados</h3>
        <Badge variant="outline">{students.length} alunos</Badge>
      </div>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Aluno</TableHead>
              <TableHead>Idade / Série</TableHead>
              <TableHead>Responsável</TableHead>
              <TableHead>Contato</TableHead>
              <TableHead>Frequência</TableHead>
              <TableHead>Desempenho</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => {
              const attendance = student.attendance ?? 90;
              return (
                <TableRow
                  key={student.enrollmentId}
                  className="hover:bg-accent/50"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-primary text-white text-xs">
                          {getInitials(student.studentName)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{student.studentName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {student.age ? `${student.age} anos` : student.gradeLevel}
                  </TableCell>
                  <TableCell>{student.parent || "-"}</TableCell>
                  <TableCell>
                    {student.parentPhone || student.parentEmail ? (
                      <div className="flex flex-col gap-1 text-sm">
                        {student.parentPhone && (
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Phone className="w-3 h-3" />
                            <span>{student.parentPhone}</span>
                          </div>
                        )}
                        {student.parentEmail && (
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Mail className="w-3 h-3" />
                            <span className="text-xs">
                              {student.parentEmail}
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-sm">
                        {student.cpf}
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress value={attendance} className="h-2 w-16" />
                      <span className="text-sm font-medium">{attendance}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getPerformanceBadge(student.performance, student.status)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        title="Visualizar detalhes"
                        onClick={() => handleViewDetails(student.studentId)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        title="Remover Aluno"
                        className="text-red-500 hover:text-red-700"
                        onClick={() => handleRemove(student.studentId)}
                      >
                        <Trash className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
