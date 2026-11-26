export type TuitionStatus = "PAGO" | "PARCIAL" | "PENDENTE";

export interface PaymentHistoryItem {
  id: number | string;
  amount: number;
  method: string;
  date: string;
  time: string;
}

export interface TuitionResponse {
  id: number;
  studentId: number;
  studentName: string;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  month?: string;
  year?: number;
  status: TuitionStatus;
  dueDate: string;
  payments?: PaymentHistoryItem[];
}

export interface CreatePaymentRequest {
  amount: number;
  paymentMethod: string;
}

export interface PaymentResponse {
  id: string;
  tuitionId: string;
  tuitionStatus: TuitionStatus;
  paidAmount: number;
  paymentMethod: string;
  paymentDate: string;
}
