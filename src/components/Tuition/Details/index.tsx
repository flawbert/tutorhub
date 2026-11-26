"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  DollarSign,
  User,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TuitionResponse, TuitionStatus } from "@/types/payment";
import { formatDate } from "@/utils/date";
import PaymentDialog from "../PaymentDialog";

type TuitionDetailsClientProps = {
  initialTuition: TuitionResponse;
};

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

export default function TuitionDetailsClient({
  initialTuition,
}: TuitionDetailsClientProps) {
  const router = useRouter();
  const [tuition, setTuition] = useState<TuitionResponse>(initialTuition);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);

  const remaining = Math.max(0, tuition.totalAmount - tuition.paidAmount);
  const progressPercentage =
    tuition.totalAmount > 0
      ? (tuition.paidAmount / tuition.totalAmount) * 100
      : 0;
  const payments = tuition.payments || [];

  const getStatusBadge = (status: TuitionStatus) => {
    switch (status) {
      case "PAGO":
        return (
          <Badge className="bg-green-100 text-green-700 border-green-200">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            PAGO
          </Badge>
        );
      case "PARCIAL":
        return (
          <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">
            <Clock className="w-3 h-3 mr-1" />
            PARCIAL
          </Badge>
        );
      case "PENDENTE":
        return (
          <Badge className="bg-red-100 text-red-700 border-red-200">
            <Clock className="w-3 h-3 mr-1" />
            PENDENTE
          </Badge>
        );
    }
  };

  function handlePaymentSuccess(amountPaid?: number, method?: string) {
    if (amountPaid && method) {
      const now = new Date();
      const nextPaid = Math.min(
        tuition.totalAmount,
        tuition.paidAmount + amountPaid,
      );
      const nextRemaining = Math.max(0, tuition.totalAmount - nextPaid);
      const nextStatus: TuitionStatus =
        nextRemaining <= 0 ? "PAGO" : nextPaid > 0 ? "PARCIAL" : "PENDENTE";

      setTuition((prev) => ({
        ...prev,
        paidAmount: nextPaid,
        remainingAmount: nextRemaining,
        status: nextStatus,
        payments: [
          ...(prev.payments || []),
          {
            id: Date.now(),
            amount: amountPaid,
            method,
            date: now.toISOString().split("T")[0],
            time: now.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ],
      }));
    }
    router.refresh();
  }

  return (
    <div>
      <div className="mb-8">
        <Button
          variant="ghost"
          className="mb-4 gap-2"
          onClick={() => router.push("/mensalidades")}
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para Mensalidades
        </Button>

        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-semibold text-foreground mb-2">
              Detalhes da Mensalidade
            </h1>
            <p className="text-muted-foreground">
              {tuition.month ? `${tuition.month} ${tuition.year} - ` : ""}
              {tuition.studentName}
            </p>
          </div>

          {tuition.status !== "PAGO" && (
            <Button
              className="gap-2"
              onClick={() => setIsPaymentDialogOpen(true)}
            >
              <CreditCard className="w-4 h-4" />
              Registrar Pagamento
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Aluno</p>
              <p className="font-semibold">{tuition.studentName}</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Matrícula:</span>
              <span className="font-medium">#{tuition.studentId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Vencimento:</span>
              <span className="font-medium">{formatDate(tuition.dueDate)}</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Valor Total</p>
                  <p className="text-2xl font-semibold">
                    {formatCurrency(tuition.totalAmount)}
                  </p>
                </div>
              </div>
              {getStatusBadge(tuition.status)}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Progresso do Pagamento
                </span>
                <span className="font-medium">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
              <div className="flex justify-between text-sm">
                <span className="text-green-600 font-medium">
                  Pago: {formatCurrency(tuition.paidAmount)}
                </span>
                <span className="text-red-600 font-medium">
                  Restante: {formatCurrency(remaining)}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold">Histórico de Pagamentos</h3>
            <p className="text-sm text-muted-foreground">
              {payments.length} pagamento(s) registrado(s)
            </p>
          </div>
        </div>

        {payments.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground mb-2">
              Nenhum pagamento registrado
            </p>
            <p className="text-sm text-muted-foreground">
              Clique em &quot;Registrar Pagamento&quot; para adicionar o
              primeiro pagamento
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {payments.map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-700">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-green-600">
                      {formatCurrency(payment.amount)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {payment.method}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">
                    {formatDate(payment.date)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {payment.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <PaymentDialog
        isPaymentDialogOpen={isPaymentDialogOpen}
        setIsPaymentDialogOpen={setIsPaymentDialogOpen}
        selectedTuition={tuition}
        onPaymentSucess={handlePaymentSuccess}
      />
    </div>
  );
}
