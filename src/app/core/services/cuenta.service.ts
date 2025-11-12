import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cuenta } from '../models/cuenta.model';

@Injectable({ providedIn: 'root' })
export class CuentaService {
  private apiUrl = 'https://localhost:44310/api/cuenta';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Cuenta[]> {
    return this.http.get<Cuenta[]>(this.apiUrl);
  }

  getById(id: number): Observable<Cuenta> {
    return this.http.get<Cuenta>(`${this.apiUrl}/${id}`);
  }

  create(cuenta: Cuenta): Observable<any> {
    return this.http.post(this.apiUrl, cuenta);
  }

  update(id: number, cuenta: Cuenta): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, cuenta);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
