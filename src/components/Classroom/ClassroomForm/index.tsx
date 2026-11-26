"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createClassroom } from "@/services/classroom-service";
import { toast } from "sonner";

type ClassroomFormTypes = {
  onOpenChange: (open: boolean) => void;
};

export function ClassroomForm({ onOpenChange }: ClassroomFormTypes) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    teacher: "Prof. Eduardo",
    capacity: "20",
    shift: "VESPERTINO",
    startTime: "14:00",
    endTime: "16:00",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createClassroom({
        name: formData.name || undefined,
        teacher: formData.teacher || "Prof. Eduardo",
        capacity: Number(formData.capacity) || 20,
        shift: formData.shift,
        startTime: formData.startTime,
        endTime: formData.endTime,
      });
      toast.success("Turma criada com sucesso!");
      router.refresh();
      onOpenChange(false);
    } catch {
      toast.error("Erro ao criar turma.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2 space-y-2">
          <Label>Nome da Turma</Label>
          <Input
            name="name"
            placeholder="Ex: 5º Ano C"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-2">
          <Label>Turno *</Label>
          <Select
            value={formData.shift}
            onValueChange={(val) => setFormData({ ...formData, shift: val })}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione o turno" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="MATUTINO">Matutino</SelectItem>
              <SelectItem value="VESPERTINO">Vespertino</SelectItem>
              <SelectItem value="NOTURNO">Noturno</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Capacidade</Label>
          <Input
            type="number"
            name="capacity"
            min={1}
            value={formData.capacity}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-2">
          <Label>Horário início *</Label>
          <Input
            type="time"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
          />
        </div>

        <div className="space-y-2">
          <Label>Horário fim *</Label>
          <Input
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => onOpenChange(false)}
        >
          Cancelar
        </Button>
        <Button type="submit" className="cursor-pointer">
          Criar Turma
        </Button>
      </div>
    </form>
  );
}
