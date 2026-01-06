import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UnitI {
  unitId: number;
  unitName: string;
  isActive: boolean;
}

@Injectable({ providedIn: 'root'})
export class UnitService {
   private baseUrl = 'http://localhost:5006/api/v1';

  constructor(private http: HttpClient) {}

  getActiveUnits(): Observable<UnitI[]> {
    return this.http.get<UnitI[]>(`${this.baseUrl}/unit/active`);
  }
}
