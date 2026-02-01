

import { UserStore } from '@/pages/auth/AuthGurd/userinfo/user.service';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, Input, SimpleChanges } from '@angular/core';
import { FormGroup, FormsModule } from '@angular/forms';
import { ConfirmationService, MessageService, SharedModule } from 'primeng/api';
import { environment } from 'src/environments/environment';
import { Dialog } from 'primeng/dialog';
import { Tooltip } from 'primeng/tooltip';
// import { Reportview } from '../../reportview/reportview';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { TableModule } from 'primeng/table';
// import { SpForm } from '../sp-form/sp-form';
import { Select } from 'primeng/select';
import { Textarea } from 'primeng/textarea';
import { computeAging } from '@/module/Fucntions/Aging';
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { Button } from "primeng/button";

import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { DatePicker } from "primeng/datepicker";
@Component({
    selector: 'app-nocpendinglist',
    imports: [CommonModule, FormsModule, SharedModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule, ConfirmDialog, TableModule, Select, IconField, InputIcon, Button, DatePicker],
    templateUrl: './nocpendinglist.html',
  styleUrl: './nocpendinglist.scss',
    providers: [ConfirmationService]
})




export class Nocpendinglist {


    yarnnoclist: any[] = [];
    showPartPopup = false;
    selectedPart: any = {};

    yesNoOptions = [
        { label: 'Yes', value: true },
        { label: 'No', value: false }
    ];

    storeOptions = []; // load from API

    categoryOptions = [
        { label: 'Technical Manager', value: 'TECHNICAL_MANAGER' },
        { label: 'Production Manager', value: 'PM' },
        { label: 'Tech DGM', value: 'DGM' }
    ];

    sprecCategoryOptions = [
        { label: 'Yes', value: true },
        { label: 'No', value: false }
    ];

    userStore = inject(UserStore);
    public user = this.userStore?.user()?.user;
    showApprovalDialog = false;
    selectedRepair: any = null;

    selectedStatus: string = '';
    statusOptions = [
        { label: 'Pending', value: 'PENDING' },
        { label: 'Approved', value: 'APPROVED' },
        { label: 'Rejected', value: 'REJECTED' }
    ];
    private apiUrl = environment.productionApiUrl;
    repairInfo: any | null = null; // will store the response from backend
    showDetails = false;
    selectedRow: any = null;
    showreportDialog = false;

    showStoreFormDialog = false;

    showRejectDialog = false;
    rejectRemarks = '';
    pendingRejectItem: any = null;

    showRejectForm = false;
    rejectedItem: any = null;

    unitOptions: any[] = [];












    // Date range filter
fromDate: Date | null = null;
toDate: Date | null = null;

// Dropdown filters
selectedUnit: string= '' ;
selectedApprovalType: string | null = null;


approvalTypeOptions = [
    { label: 'Technical Officer', value: 'TECHNICAL_OFFICER' },
    { label: 'Tech In-Charge', value: 'TECH_IN_CHARGE' },
    { label: 'Production Manager', value: 'PM' },
    { label: 'DGM', value: 'DGM' },
    { label: 'Technical Manager', value: 'TECHNICAL_MANAGER' }
];

// Keep a copy of original data
originalRepairInfo: any[] = [];

    @Input() approvalType: string = '';
    @Input() approvalEmpId!: number;
    @Input() selectedcompid: string  = 'null';
    constructor(
        private http: HttpClient,
        private msg: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnChanges(changes: SimpleChanges): void {
        this.loadYarnNocList();
        console.log('approval type', this.approvalType);
    }

    ngOnInit(): void {
        this.loadYarnNocList();
    }

    formatDateTimeLocal(date: string | Date): string {
        if (!date) return this.getCurrentDateTimeLocal(); // fallback to now if null
        const d = new Date(date);
        const pad = (n: number) => n.toString().padStart(2, '0');

        const year = d.getFullYear();
        const month = pad(d.getMonth() + 1);
        const day = pad(d.getDate());
        const hours = pad(d.getHours());
        const minutes = pad(d.getMinutes());

        return `${year}-${month}-${day}T${hours}:${minutes}`;
    }

    getCurrentDateTimeLocal(): string {
        const now = new Date();

        // Get components with leading zeros
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');

        // Format: YYYY-MM-DDTHH:MM
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    }



    loadYarnNocList() {
       
        this.http
            .get<any>(`${this.apiUrl}/api/v1/styleandnoc`)
            .subscribe({
                next: (data) => {
                 
                  let syarnnoclist = data.map((r: any) => {
                      
                        return {
                            ...r,
                            aging: computeAging(r.KnittStartDate, r.RequisitionDate),
                        };
                    });
                        this.yarnnoclist=syarnnoclist

                    console.log('yarn noc list', syarnnoclist);
                },
                error: (err) => {
                    this.msg.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: 'Failed to load repair info'
                    });
                }
            });
    }









filterByDateRange() {
    const from = this.fromDate ? new Date(this.fromDate) : null;
    const to = this.toDate ? new Date(this.toDate) : null;
    if (to) to.setHours(23, 59, 59, 999);

    this.applyAllFilters();
}

applyDropdownFilters() {
    this.applyAllFilters();
}

onGlobalFilter(dt: any, event: Event) {
    const value = (event.target as HTMLInputElement)?.value || '';
    dt.filterGlobal(value, 'contains');
}

 
clearFilters() {
    this.fromDate = null;
    this.toDate = null;
    this.selectedStatus = '';
    this.selectedUnit = '';
    this.selectedApprovalType = null;
    this.repairInfo = [...this.originalRepairInfo];
}

private applyAllFilters() {
    console.log("selected unit",this.selectedUnit,typeof(this.selectedUnit),this.originalRepairInfo);
    this.repairInfo = this.originalRepairInfo.filter(row => {
        console.log("new row",typeof(row?.compliandetails?.unitId))
        const crDate = new Date(row.compliandetails?.crDt || row.createdDate);
        if (this.fromDate && crDate < this.fromDate) return false;
        if (this.toDate && crDate > new Date(this.toDate.setHours(23, 59, 59, 999))) return false;

        if (this.selectedStatus && row.currentUserStatus !== this.selectedStatus) return false;

        if (this.selectedUnit && row?.compliandetails?.unitId !==  this.selectedUnit) return false;

        if (this.selectedApprovalType) {
            const approvalKeyMap: any = {
                TECHNICAL_OFFICER: 'technicalOfficerAppStatus',
                TECH_IN_CHARGE: 'techInChargeAppStatus',
                PM: 'pmApvStatus',
                DGM: 'dgmApvStatus',
                TECHNICAL_MANAGER: 'technicalManagerAppStatus'
            };
            const key = approvalKeyMap[this.selectedApprovalType];
            if (row[key] !== 'PENDING' && row[key] !== 'APPROVED') return false;
        }

        return true;
    });
}



toggleSpare(repair: any) {
  repair.__expanded = !repair.__expanded;
}


    
}
