

// src/app/core/models/settlement.model.ts
export interface SettlementRequest {
  claimId: number; utrNumber: string;
  paymentDate: string; paymentMode: string;
  settledAmount: number; tdsDeducted?: number;
  disallowedAmount?: number; disallowanceReason?: string;
}
export interface Settlement {
  id: number; utrNumber: string;
  settledAmount: number; status: string; paymentDate: string;
}
