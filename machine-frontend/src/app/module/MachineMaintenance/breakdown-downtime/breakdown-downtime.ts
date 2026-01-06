import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DowntimeRecord {
  unitName: string;
  totalDowntime: number;
  zone: string;
  machineId: string;
  mcBrand: string;
  mcModel: string;
  gg: string;
  factorySerial: string;
  shift: string;
  operatorName: string;
  issueType: string;
  issueDescription: string;
  status: string;
  occurrenceStartTime: string;
  issueRaisedTime: string;
  technicianName: string;
  technicianId: string;
  repairStartTime: string;
  fixedBy: string;
  repairEndTime: string;
  sparePartsUsed: string;
}

@Component({
  selector: 'app-breakdown-downtime',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './breakdown-downtime.html',
  styleUrl: './breakdown-downtime.css'
})
export class DowntimeTableComponent {

  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  records: DowntimeRecord[] = [
    {
      unitName: "Knitting",
      totalDowntime: 45,
      zone: "A",
      machineId: "MCH-101",
      mcBrand: "Yamato",
      mcModel: "YM-220",
      gg: "14",
      factorySerial: "FS-8821",
      shift: "A",
      operatorName: "Rahim",
      issueType: "Electrical",
      issueDescription: "Motor not starting",
      status: "Pending",
      occurrenceStartTime: "2025-01-20 10:20 AM",
      issueRaisedTime: "2025-01-20 10:25 AM",
      technicianName: "Karim",
      technicianId: "TEC-14",
      repairStartTime: "",
      fixedBy: "",
      repairEndTime: "",
      sparePartsUsed: ""
    }
  ];

  isSorted(col: string) {
  return this.sortColumn === col ? this.sortDirection : null;
  }
  
  sort(col: string) {
    if (this.sortColumn === col) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = col;
      this.sortDirection = 'asc';
    }

    this.records.sort((a: any, b: any) => {
      const valA = a[col];
      const valB = b[col];

      if (valA < valB) return this.sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }
}
