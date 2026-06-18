// src/app/core/services/claim.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Claim, FinalBillRequest } from '../models/claim.model';

@Injectable({ providedIn: 'root' })
export class ClaimService {
  private url = `${environment.apiUrl}/claim`;
  constructor(private http: HttpClient) {}

  submit(req: FinalBillRequest) { return this.http.post<Claim>(`${this.url}/submit`, req); }
  getById(id: number)           { return this.http.get<Claim>(`${this.url}/${id}`); }
}
