// src/app/core/models/preauth.model.ts
export interface PreAuthRequest {
  patientId: number; hospitalId: number;
  diagnosisCode: string; diagnosisDescription: string;
  procedureCode: string; procedureDescription: string;
  estimatedAmount: number;
}
export interface PreAuth {
  id: number; referenceNumber: string;
  status: string; estimatedAmount: number;
  approvedAmount: number; submittedAt: string;
}
