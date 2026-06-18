// src/app/core/services/preauth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { PreAuth, PreAuthRequest } from '../models/preauth.model';

@Injectable({ providedIn: 'root' })
export class PreAuthService {
  private url = `${environment.apiUrl}/preauth`;
  constructor(private http: HttpClient) {}

  submit(req: PreAuthRequest)   { return this.http.post<PreAuth>(`${this.url}/submit`, req); }
  getById(id: number)           { return this.http.get<PreAuth>(`${this.url}/${id}`); }
}
