// src/app/core/services/query.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { QueryItem } from '../models/query.model';

@Injectable({ providedIn: 'root' })
export class QueryService {
  private url = `${environment.apiUrl}/query`;
  constructor(private http: HttpClient) {}

  listByPreAuth(preAuthId: number) {
    return this.http.get<QueryItem[]>(`${this.url}/preauth/${preAuthId}`);
  }
  respond(queryId: number, body: any) {
    return this.http.post<QueryItem>(`${this.url}/${queryId}/respond`, body);
  }
}
