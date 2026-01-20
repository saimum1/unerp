import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { DatePickerModule, DatePicker } from 'primeng/datepicker';
import { MessageService } from 'primeng/api';
import { MachineComplainI, MachineComplainService, MachineComplainViewI } from '../../../../service/machine-complain-service';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { UserStore } from '@/pages/auth/AuthGurd/userinfo/user.service';
import { Csloader } from "@/elements/cloader/csloader/csloader";
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { Approvalpage } from "../../approvalpage/approvalpage";
import { computeAging } from '@/module/Fucntions/Aging';
import { ChartModule } from "primeng/chart";
import { Button } from "primeng/button";
import { Select } from "primeng/select";
import { RepairTicketI } from '../../waiting-machine/waiting-machine';
import { Dialog } from "primeng/dialog";
import { MachineDetails } from "../../machine-details/machine-details";
import { MachineDetailsVM } from '../../inprogress-machine/inprogress-machine';


@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, Csloader, TableModule, DatePicker, FormsModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule, Approvalpage, ChartModule, Button, Dialog, MachineDetails],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
   selectedMachine: MachineDetailsVM | null = null;
  // Data Arrays
  last12monthdata:any[]=[];
  downtimeChartData: any;
downtimeChartOptions: any;
  originalRows: MachineComplainViewI[] = [];
  viewrows: MachineComplainViewI[] = [];
  apiUrl = environment.productionApiUrl;
      protected userStore = inject(UserStore);
  // Dialog State
  showForm: boolean = false;
  selectedRow: MachineComplainI | null = null;
  isEditMode = false;

  // Date Filters
  fromDate: Date | null = null;
  toDate: Date | null = null;
loading = false;


showDetails = false;


unitsSummary: any[] = [];
selectedUnitId: number | null = null;
loadingUnits = false;
loadingMachines = false;

  machines: RepairTicketI[] = []; 

  constructor(
    private machineComplainService: MachineComplainService,
    private messageService: MessageService,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    // this.loadData();
    this.loadLAst12monthdata();
  this.loadUnitsSummary();

  }


 getDownTimeString(totalDownTimeMinutes: number): string {
    if (totalDownTimeMinutes >= 1440) {
      const days = Math.floor(totalDownTimeMinutes / 1440);
      const hours = Math.floor((totalDownTimeMinutes % 1440) / 60);
      const minutes = totalDownTimeMinutes % 60;
      return `${days}d ${hours}h ${minutes}m`;
    } else if (totalDownTimeMinutes >= 60) {
      const hours = Math.floor(totalDownTimeMinutes / 60);
      const minutes = totalDownTimeMinutes % 60;
      return `${hours}h ${minutes}m`;
    } else {
      return `${totalDownTimeMinutes}m`;
    }
  }


  loadLAst12monthdata(): void {
    this.http.get<any[]>(this.apiUrl+'/api/v1/dashboard/lasttwelvemonthdata').subscribe({
      next: data => {
         console.log("last12monthdata",data)
        this.last12monthdata = data;
            this.prepareDowntimeChart(data);
        this.loading = false;
      },
      error: err => console.error('Error loading units', err)
    });
  }


    loadWaitingMachinesById(id: any) {
      console.log("compid",id)
      this.http.get<RepairTicketI[]>(`${this.apiUrl}/api/v1/WaitingMachine/getbyid`,{ params: { CompId: id} }).subscribe({
        next: data => {
          console.log("selected machine   data", data);
        let item = data[0];

           this.selectedMachine = {
    compId: item.compId,

    // Existing interface fields
    unit: item.unitName?? 'N/A',          // no unit in API yet
    zone: item.zoneName ?? 'N/A',

    GG: item.gauge ?? 'N/A',
    machineId: item.machineCode ?? item.machineId?.toString() ?? 'N/A',
    mcBrand: item.brand ?? 'N/A',
    factorySerial: item.internalSlNo ?? 'N/A',

    issueType: item.issueType ?? 'N/A',
    issueDescription: item.issueDescription ?? 'N/A',
    shift: item.shift ?? 'N/A',

    technicianName: item.techAssignedName ?? 'N/A',
    operatorName: item.operatorName ?? 'N/A',

    issueRaisedTime: item.issueDate ?? 'N/A',
    status: item.status ?? 'N/A',

    startTime: item.repairStartTime ?? 'N/A',
    endTime: item.repairEndTime ?? 'N/A',

    // Derived fields
    punchIn: item.repairStartTime ?? null,
    punchOut: item.repairEndTime ?? null,

    page: 'waiting'
  };
          this.showDetails = true;
        },
        error: err => console.error('Failed to load waiting machines', err)
      });
    }


  prepareDowntimeChart(data: any[]): void {

  const labels = data.map(x => x.MonthName);
  const values = data.map(x => x.TotalDownTimeMinutes);

  this.downtimeChartData = {
    labels,
    datasets: [
      {
        label: 'Downtime (Minutes)',
        data: values,
        borderRadius: 10,
        barThickness: 30
      }
    ]
  };

  this.downtimeChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (ctx: any) => {
            const min = ctx.raw;
            const h = Math.floor(min / 60);
            const m = min % 60;
            return `Downtime: ${h}h ${m}m`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: number) => {
            const h = Math.floor(value / 60);
            return `${h}h`;
          }
        }
      }
    }
  };
}






loadUnitsSummary(): void {
  this.loadingUnits = true;
  this.http.get<any[]>(`${this.apiUrl}/api/v1/dashboard`).subscribe({
    next: res => {
      console.log("dataunitwise",res)
      this.unitsSummary = res;
      this.loadingUnits = false;
    },
    error: () => this.loadingUnits = false
  });
}

  loadMachinesForUnit(unitId: number): void {
    this.loading = true;
    this.selectedUnitId = unitId;
    this.http.get<any[]>(this.apiUrl+`/api/v1/dashboard?unitId=${unitId}`).subscribe({
      next: data => {
         console.log("machinecomplaindata",data)
      const enrichedData = data.map((r: any) => ({
        ...r,
        agingText: computeAging(r.MachineCrDt, r.repairEndTime)
      }));

      this.originalRows = enrichedData;
      this.viewrows = [...enrichedData];
        this.loading = false;
      },
      error: err => console.error('Error loading units', err)
    });
  }




  // --- FILTERS ---

  filterByDateRange() {
    if (!this.fromDate && !this.toDate) {
      this.viewrows = [...this.originalRows];
      return;
    }

    const from = this.fromDate ? new Date(this.fromDate) : null;
    const to = this.toDate ? new Date(this.toDate) : null;

    if (to) to.setHours(23, 59, 59, 999);

    this.viewrows = this.originalRows.filter(row => {
      const issueDate = new Date(row.issueDate);
      if (from && issueDate < from) return false;
      if (to && issueDate > to) return false;
      return true;
    });
  }

  clearDateFilter() {
    this.fromDate = null;
    this.toDate = null;
    this.viewrows = [...this.originalRows];
  }

  onGlobalFilter(dt: any, event: Event) {
    const input = event.target as HTMLInputElement | null;
    dt.filterGlobal(input?.value ?? '', 'contains');
  }


  handleError(err: any, action: string) {
    console.error(`Error ${action}:`, err);
    this.messageService.add({ severity: 'error', summary: 'Error', detail: `Failed to ${action}.` });
  }



  closeDialog() {
    this.showDetails = false;
    this.selectedMachine = null;
  }
}
