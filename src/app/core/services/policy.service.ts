// src/app/core/services/policy.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PolicyService {
  private url = `${environment.apiUrl}/policy`;
  constructor(private http: HttpClient) {}

  verify(payload: any) {
    return this.http.post<any>(`${this.url}/verify`, payload);
  }
}
