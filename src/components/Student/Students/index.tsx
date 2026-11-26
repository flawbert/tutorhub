"use client";

import Link from "next/link";
import { Card } from "../../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Eye, Filter, Search } from "lucide-react";
import { useState } from "react";
import { StudentResponse } from "@/types/student";
import { GradeLevelLabels } from "@/enums/gradeLevel";
import { calculateAge } from "@/utils/calculateAge";

type StudentsListProps = {
  initialStudents: StudentResponse[];
};

export default function StudentsList({ initialStudents }: StudentsListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<"TODOS" | "Ativa" | "Inativa">("TODOS");

  const cycleFilter = () => {
    setStatusFilter((prev) =>
      prev === "TODOS" ? "Ativa" : prev === "Ativa" ? "Inativa" : "TODOS",
    );
  };

  const filteredStudents = initialStudents.filter((student) => {
    const classLabel =
      student.className || GradeLevelLabels[student.gradeLevel] || "";
    const status = student.status || "Ativa";
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      classLabel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.responsibleName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "TODOS" || status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex-1 min-w-[240px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            type="text"
            placeholder="Buscar por nome ou turma..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-card"
          />
        </div>
        <Button variant="outline" className="gap-2" onClick={cycleFilter}>
          <Filter className="w-4 h-4" />
          {statusFilter === "TODOS" ? "Filtros" : `Status: ${statusFilter}`}
        </Button>
        <Link href="/matricula">
          <Button className="gap-2">Nova Matrícula</Button>
        </Link>
      </div>

      <Card className="p-6">
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Turma</TableHead>
                <TableHead>Idade</TableHead>
                <TableHead>Responsável</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => {
                const status = student.status || "Ativa";
                const classLabel =
                  student.className || GradeLevelLabels[student.gradeLevel];
                return (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{classLabel}</TableCell>
                    <TableCell>{calculateAge(student.birthDate)} anos</TableCell>
                    <TableCell>{student.responsibleName}</TableCell>
                    <TableCell>{student.responsiblePhone}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          status === "Ativa"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {status}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/alunos/${student.id}`}>
                        <Button variant="ghost" size="sm" className="gap-2">
                          <Eye className="w-4 h-4" />
                          Ver Perfil
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Nenhum aluno encontrado</p>
          </div>
        )}
      </Card>
    </>
  );
}
