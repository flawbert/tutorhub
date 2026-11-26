"use client";

import { TuitionResponse } from "@/types/payment";
import TuitionTable from "../Table";
import TuitionStats from "../TuitionStats";
import PaymentDialog from "../PaymentDialog";
import Filters from "../Filters";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type TuitionContentProps = {
  tuitionsData: TuitionResponse[];
};

const extractMonthName = (tuition: TuitionResponse) => {
  if (tuition.month) return tuition.month;
  const parsed = new Date(tuition.dueDate);
  if (!isNaN(parsed.getTime())) {
    const m = parsed.toLocaleDateString("pt-BR", { month: "long" });
    return m.charAt(0).toUpperCase() + m.slice(1);
  }
  return "";
};

export default function TuitionsContent({ tuitionsData }: TuitionContentProps) {
  const router = useRouter();
  const [tuitions, setTuitions] = useState<TuitionResponse[]>(tuitionsData);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("TODOS");
  const [monthFilter, setMonthFilter] = useState("TODOS");
  const [selectedTuition, setSelectedTuition] =
    useState<TuitionResponse | null>(null);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);

  useEffect(() => {
    setTuitions(tuitionsData);
  }, [tuitionsData]);

  const filteredTuitions = tuitions.filter((tuition) => {
    const matchesSearch = tuition.studentName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "TODOS" || tuition.status === statusFilter;
    const matchesMonth =
      monthFilter === "TODOS" || extractMonthName(tuition) === monthFilter;

    return matchesSearch && matchesStatus && matchesMonth;
  });

  const totalExpected = filteredTuitions.reduce(
    (acc, t) => acc + t.totalAmount,
    0,
  );
  const totalReceived = filteredTuitions.reduce(
    (acc, t) => acc + t.paidAmount,
    0,
  );
  const totalPending = filteredTuitions.reduce(
    (acc, t) => acc + (t.totalAmount - t.paidAmount),
    0,
  );

  function handlePaymentSuccess(amountPaid?: number) {
    if (selectedTuition && amountPaid) {
      setTuitions((prev) =>
        prev.map((item) => {
          if (item.id !== selectedTuition.id) return item;
          const nextPaid = Math.min(
            item.totalAmount,
            item.paidAmount + amountPaid,
          );
          const nextRemaining = Math.max(0, item.totalAmount - nextPaid);
          const nextStatus =
            nextRemaining <= 0
              ? "PAGO"
              : nextPaid > 0
                ? "PARCIAL"
                : "PENDENTE";
          return {
            ...item,
            paidAmount: nextPaid,
            remainingAmount: nextRemaining,
            status: nextStatus,
          };
        }),
      );
    }
    router.refresh();
  }

  return (
    <div>
      <TuitionStats
        totalExpected={totalExpected}
        totalReceived={totalReceived}
        totalPending={totalPending}
      />

      <Filters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        monthFilter={monthFilter}
        setMonthFilter={setMonthFilter}
      />

      <TuitionTable
        tuitions={filteredTuitions}
        setIsPaymentDialogOpen={setIsPaymentDialogOpen}
        setSelectedTuition={setSelectedTuition}
      />

      <PaymentDialog
        isPaymentDialogOpen={isPaymentDialogOpen}
        selectedTuition={selectedTuition}
        setIsPaymentDialogOpen={setIsPaymentDialogOpen}
        onPaymentSucess={handlePaymentSuccess}
      />
    </div>
  );
}
