"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import { createPayment } from "@/services/payment-service";
import { TuitionResponse } from "@/types/payment";
import { toast } from "sonner";

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

type PaymentDialogProps = {
  isPaymentDialogOpen: boolean;
  setIsPaymentDialogOpen: (value: boolean) => void;
  selectedTuition: TuitionResponse | null;
  onPaymentSucess: (amountPaid?: number, method?: string) => void;
};

export default function PaymentDialog({
  isPaymentDialogOpen,
  setIsPaymentDialogOpen,
  selectedTuition,
  onPaymentSucess,
}: PaymentDialogProps) {
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isPaymentDialogOpen && selectedTuition) {
      const remaining = Math.max(
        0,
        selectedTuition.totalAmount - selectedTuition.paidAmount,
      );
      setPaymentAmount(remaining.toFixed(2));
      setPaymentMethod("");
    }
  }, [isPaymentDialogOpen, selectedTuition]);

  const handleConfirmPayment = async () => {
    if (!selectedTuition) return;

    if (!paymentMethod) {
      toast.error("Selecione um método de pagamento");
      return;
    }

    const amount = Number(paymentAmount.replace(",", "."));
    if (isNaN(amount) || amount <= 0) {
      toast.error("Insira um valor válido");
      return;
    }

    const remaining = selectedTuition.totalAmount - selectedTuition.paidAmount;
    if (amount > remaining + 0.001) {
      toast.error("Valor excede o restante a pagar");
      return;
    }

    try {
      setIsSubmitting(true);
      await createPayment(String(selectedTuition.id), {
        amount,
        paymentMethod,
      });

      toast.success("Pagamento registrado com sucesso!", {
        description: `${formatCurrency(amount)} via ${paymentMethod}`,
      });

      onPaymentSucess(amount, paymentMethod);
      setIsPaymentDialogOpen(false);
      setPaymentAmount("");
      setPaymentMethod("");
    } catch {
      toast.error("Falha ao registrar o pagamento. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const remaining =
    (selectedTuition?.totalAmount || 0) - (selectedTuition?.paidAmount || 0);

  return (
    <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Registrar Pagamento</DialogTitle>
          <DialogDescription>
            Registre o pagamento da mensalidade de{" "}
            <strong>{selectedTuition?.studentName}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="bg-accent p-4 rounded-lg space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Valor Total:</span>
              <span className="font-medium">
                {formatCurrency(selectedTuition?.totalAmount || 0)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Já Pago:</span>
              <span className="font-medium text-green-600">
                {formatCurrency(selectedTuition?.paidAmount || 0)}
              </span>
            </div>
            <div className="flex justify-between text-sm border-t border-border pt-2">
              <span className="text-muted-foreground">Restante:</span>
              <span className="font-semibold text-red-600">
                {formatCurrency(remaining)}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Valor do Pagamento</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                R$
              </span>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                className="pl-10"
                placeholder="0,00"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="method">Método de Pagamento</Label>
            <Select value={paymentMethod} onValueChange={setPaymentMethod}>
              <SelectTrigger id="method" className="w-full">
                <SelectValue placeholder="Selecione o método" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PIX">PIX</SelectItem>
                <SelectItem value="Cartão de Crédito">
                  Cartão de Crédito
                </SelectItem>
                <SelectItem value="Cartão de Débito">
                  Cartão de Débito
                </SelectItem>
                <SelectItem value="Dinheiro">Dinheiro</SelectItem>
                <SelectItem value="Transferência Bancária">
                  Transferência Bancária
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setIsPaymentDialogOpen(false)}
          >
            Cancelar
          </Button>
          <Button onClick={handleConfirmPayment} disabled={isSubmitting}>
            {isSubmitting ? "Confirmando..." : "Confirmar Pagamento"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
