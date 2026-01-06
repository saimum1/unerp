import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DropdownItem {
  id: number;
  text: string;
}

export interface MachineOperatorDropdown {
  machines: DropdownItem[];
  operators: DropdownItem[];
}

@Injectable({
  providedIn: 'root'
})
export class DropDownService {

  private baseUrl = 'http://localhost:5006/api/v1/dropdown';

  constructor(private http: HttpClient) {}

  getMachineOperatorByZone(zoneId: number): Observable<MachineOperatorDropdown> {
    return this.http.get<MachineOperatorDropdown>(
      `${this.baseUrl}/machine-operator/by-zone/${zoneId}`
    );
  }
}