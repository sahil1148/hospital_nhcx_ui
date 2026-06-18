// src/app/core/models/claim.model.ts
export interface FinalBillRequest {
  patientId: number; hospitalId: number;
  preAuthId?: number; totalBilledAmount: number; tdsAmount?: number;
  diagnosisCode?: string; procedureCode?: string;
}
export interface Claim {
  id: number; referenceNumber: string; status: string;
  totalBilledAmount: number; approvedAmount: number;
}
