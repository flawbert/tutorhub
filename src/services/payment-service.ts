import { mockTuitions } from "@/mocks/tutorhub-data";
import {
  CreatePaymentRequest,
  PaymentResponse,
  TuitionResponse,
  TuitionStatus,
} from "@/types/payment";
import { api } from "./api";

export async function getAllTuitions(): Promise<TuitionResponse[]> {
  try {
    const resp = await api.get<TuitionResponse[]>("/tuitions");
    return resp.data;
  } catch {
    return mockTuitions;
  }
}

export async function getTuitionById(
  id: number,
): Promise<TuitionResponse | null> {
  try {
    const resp = await api.get<TuitionResponse>(`/tuitions/${id}`);
    return resp.data;
  } catch {
    return mockTuitions.find((t) => t.id === id) || null;
  }
}

export async function createPayment(
  tuitionId: string,
  data: CreatePaymentRequest,
): Promise<PaymentResponse> {
  try {
    const resp = await api.post<PaymentResponse>(
      `/payments/${tuitionId}`,
      data,
    );
    return resp.data;
  } catch {
    const now = new Date();
    const tuition = mockTuitions.find((t) => t.id === Number(tuitionId));
    let nextStatus: TuitionStatus = "PARCIAL";

    if (tuition) {
      tuition.paidAmount = Math.min(
        tuition.totalAmount,
        tuition.paidAmount + data.amount,
      );
      tuition.remainingAmount = Math.max(
        0,
        tuition.totalAmount - tuition.paidAmount,
      );
      tuition.status =
        tuition.remainingAmount <= 0
          ? "PAGO"
          : tuition.paidAmount > 0
            ? "PARCIAL"
            : "PENDENTE";
      nextStatus = tuition.status;

      tuition.payments = [
        ...(tuition.payments || []),
        {
          id: Date.now(),
          amount: data.amount,
          method: data.paymentMethod,
          date: now.toISOString().split("T")[0],
          time: now.toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ];
    }

    return {
      id: String(Date.now()),
      tuitionId,
      tuitionStatus: nextStatus,
      paidAmount: data.amount,
      paymentMethod: data.paymentMethod,
      paymentDate: now.toISOString(),
    };
  }
}
