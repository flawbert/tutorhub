"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  Download,
  Filter,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EnrolledStudentResponse } from "@/types/enrollment";
import { ClassroomResponse } from "@/types/classroom";
import { AttendanceRequest, AttendanceResponse } from "@/types/attendance";
import { saveAttendance } from "@/services/attendance-service";
import { toast } from "sonner";

interface AttendanceTableProps {
  classroomId: number | undefined;
  classrooms: ClassroomResponse[];
  initialStudents: EnrolledStudentResponse[];
  initialAttendance: AttendanceResponse[];
}

type StatusMap = Record<number, "PRESENT" | "ABSENT">;

export default function AttendanceTable({
  classroomId,
  classrooms,
  initialStudents,
  initialAttendance,
}: AttendanceTableProps) {
  const router = useRouter();

  const buildInitialMap = () => {
    const map: StatusMap = {};
    initialStudents.forEach((s) => {
      const found = initialAttendance.find(
        (a) => a.enrollmentId === s.enrollmentId,
      );
      map[s.enrollmentId] = found ? found.status : "PRESENT";
    });
    return map;
  };

  const [statusMap, setStatusMap] = useState<StatusMap>(buildInitialMap);
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>(() => {
    if (classroomId) {
      const found = classrooms.find((c) => c.id === classroomId);
      if (found) return found.name || found.code;
    }
    return "Todas";
  });
  const [presenceFilter, setPresenceFilter] = useState<
    "TODOS" | "PRESENT" | "ABSENT"
  >("TODOS");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [isSaving, setIsSaving] = useState(false);

  const classOptions = useMemo(() => {
    const names = classrooms.map((c) => c.name || c.code);
    const fromStudents = initialStudents
      .map((s) => s.className || s.gradeLevel)
      .filter(Boolean);
    return ["Todas", ...Array.from(new Set([...names, ...fromStudents]))];
  }, [classrooms, initialStudents]);

  const filteredStudents = initialStudents.filter((s) => {
    const studentClass = s.className || s.gradeLevel;
    const matchesClass =
      selectedClassFilter === "Todas" || studentClass === selectedClassFilter;
    const status = statusMap[s.enrollmentId] ?? "PRESENT";
    const matchesPresence =
      presenceFilter === "TODOS" || status === presenceFilter;
    return matchesClass && matchesPresence;
  });

  const presentCount = initialStudents.filter(
    (s) => (statusMap[s.enrollmentId] ?? "PRESENT") === "PRESENT",
  ).length;
  const totalCount = initialStudents.length;
  const absentCount = totalCount - presentCount;
  const attendanceRate =
    totalCount > 0 ? ((presentCount / totalCount) * 100).toFixed(1) : "0.0";

  function handleSelectClassChange(value: string) {
    setSelectedClassFilter(value);
    if (value === "Todas") {
      router.push("/frequencia");
    } else {
      const matched = classrooms.find((c) => (c.name || c.code) === value);
      if (matched) {
        router.push(`/frequencia?turma=${matched.id}`);
      }
    }
  }

  function toggleStatus(enrollmentId: number) {
    setStatusMap((prev) => ({
      ...prev,
      [enrollmentId]:
        (prev[enrollmentId] ?? "PRESENT") === "PRESENT" ? "ABSENT" : "PRESENT",
    }));
  }

  function toggleSelect(enrollmentId: number) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(enrollmentId)) {
        next.delete(enrollmentId);
      } else {
        next.add(enrollmentId);
      }
      return next;
    });
  }

  function toggleSelectAll() {
    if (
      selected.size === filteredStudents.length &&
      filteredStudents.length > 0
    ) {
      setSelected(new Set());
    } else {
      setSelected(new Set(filteredStudents.map((s) => s.enrollmentId)));
    }
  }

  function handleExportCsv() {
    const header = "Aluno,Turma,Frequencia Geral,Status\n";
    const rows = filteredStudents
      .map((s) => {
        const isPresent = (statusMap[s.enrollmentId] ?? "PRESENT") === "PRESENT";
        return `"${s.studentName}","${s.className || s.gradeLevel}","${
          s.attendance ?? 90
        }%","${isPresent ? "Presente" : "Ausente"}"`;
      })
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "frequencia-tutorhub.csv";
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Relatório de frequência exportado!");
  }

  async function handleSave() {
    setIsSaving(true);
    try {
      const targetClassroomId =
        classroomId ||
        classrooms.find((c) => (c.name || c.code) === selectedClassFilter)
          ?.id ||
        1;
      const payload: AttendanceRequest[] = filteredStudents.map((s) => ({
        enrollmentId: s.enrollmentId,
        status: statusMap[s.enrollmentId] ?? "PRESENT",
      }));
      await saveAttendance(targetClassroomId, payload);
      toast.success("Frequência salva com sucesso!");
    } catch {
      toast.error("Erro ao salvar frequência.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          Controle de Frequência
        </h1>
        <p className="text-muted-foreground">
          Gerencie a presença dos alunos nas aulas
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Presentes Hoje
              </p>
              <p className="text-3xl font-semibold">{presentCount}</p>
            </div>
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Ausentes Hoje
              </p>
              <p className="text-3xl font-semibold">{absentCount}</p>
            </div>
            <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Taxa de Presença
              </p>
              <p className="text-3xl font-semibold">{attendanceRate}%</p>
            </div>
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <CalendarIcon className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Total de Alunos
              </p>
              <p className="text-3xl font-semibold">{totalCount}</p>
            </div>
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>
      </div>

      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex-1 min-w-[220px]">
          <Select
            value={selectedClassFilter}
            onValueChange={handleSelectClassChange}
          >
            <SelectTrigger className="w-full bg-card">
              <SelectValue placeholder="Selecione a turma" />
            </SelectTrigger>
            <SelectContent>
              {classOptions.map((className) => (
                <SelectItem key={className} value={className}>
                  {className}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          variant="outline"
          className="gap-2"
          onClick={() =>
            setPresenceFilter((prev) =>
              prev === "TODOS"
                ? "PRESENT"
                : prev === "PRESENT"
                  ? "ABSENT"
                  : "TODOS",
            )
          }
        >
          <Filter className="w-4 h-4" />
          {presenceFilter === "TODOS"
            ? "Filtros"
            : presenceFilter === "PRESENT"
              ? "Presentes"
              : "Ausentes"}
        </Button>

        <Button variant="outline" className="gap-2" onClick={handleExportCsv}>
          <Download className="w-4 h-4" />
          Exportar
        </Button>
      </div>

      <Card className="p-6">
        <div className="mb-4">
          <h2 className="text-xl font-semibold">Frequência de Hoje</h2>
          <p className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString("pt-BR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">
                  <Checkbox
                    checked={
                      selected.size === filteredStudents.length &&
                      filteredStudents.length > 0
                    }
                    onCheckedChange={toggleSelectAll}
                  />
                </TableHead>
                <TableHead>Aluno</TableHead>
                <TableHead>Turma</TableHead>
                <TableHead>Frequência Geral</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => {
                const status = statusMap[student.enrollmentId] ?? "PRESENT";
                const isPresent = status === "PRESENT";
                const overallRate = student.attendance ?? 90;

                return (
                  <TableRow key={student.enrollmentId}>
                    <TableCell>
                      <Checkbox
                        checked={selected.has(student.enrollmentId)}
                        onCheckedChange={() =>
                          toggleSelect(student.enrollmentId)
                        }
                      />
                    </TableCell>
                    <TableCell className="font-medium">
                      {student.studentName}
                    </TableCell>
                    <TableCell>
                      {student.className || student.gradeLevel}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">{overallRate}%</span>
                        <div className="h-2 w-20 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-600"
                            style={{ width: `${overallRate}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          isPresent
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {isPresent ? "Presente" : "Ausente"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleStatus(student.enrollmentId)}
                      >
                        {isPresent ? "Marcar Falta" : "Marcar Presença"}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}

              {filteredStudents.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center text-muted-foreground py-8"
                  >
                    Nenhum registro encontrado para o filtro selecionado
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setStatusMap(buildInitialMap())}>
            Cancelar
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? "Salvando..." : "Salvar Frequência"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
