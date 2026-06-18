// src/app/core/services/settlement.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Settlement, SettlementRequest } from '../models/settlement.model';

@Injectable({ providedIn: 'root' })
export class SettlementService {
  private url = `${environment.apiUrl}/settlement`;
  constructor(private http: HttpClient) {}

  process(req: SettlementRequest) { return this.http.post<Settlement>(`${this.url}/process`, req); }
  getByClaimId(id: number)        { return this.http.get<Settlement>(`${this.url}/claim/${id}`); }
}
