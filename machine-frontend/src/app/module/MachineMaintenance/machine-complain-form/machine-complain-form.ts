// import { Component, EventEmitter, Input, Output, OnInit, SimpleChanges, inject } from '@angular/core';
// import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { HttpClient } from '@angular/common/http';

// // PrimeNG
// import { SelectModule } from 'primeng/select';
// import { ButtonModule } from 'primeng/button';
// import { TextareaModule } from 'primeng/textarea';
// import { ToastModule } from 'primeng/toast';
// import { ConfirmationService, MessageService } from 'primeng/api';
// import { FormsModule } from '@angular/forms'; 

// import { environment } from 'src/environments/environment';
// import { ConfirmDialog } from "primeng/confirmdialog";
// import { TestComponentRenderer } from '@angular/core/testing';
// import { UserStore } from '@/pages/auth/AuthGurd/userinfo/user.service';

// @Component({
//   selector: 'app-machine-complain-form',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule,
//     ReactiveFormsModule,
//     ButtonModule,
//     SelectModule,
//     TextareaModule,
//     ToastModule,
//     ConfirmDialog
// ],
//   providers: [ConfirmationService],
//   templateUrl: './machine-complain-form.html',
//   styleUrls: ['./machine-complain-form.scss']
// })
// export class MachineComplainForm implements OnInit {

//   apiUrl = environment.productionApiUrl;
//   isUpdateMode = false; // Tracks Update vs Create
//   isPopulating = false; // Stops listeners from clearing data
//   isdisabled: boolean = false;

//       userStore = inject(UserStore);
//      public user =this.userStore?.user()?.user

//   @Input() data: any = null;
//   @Input() isEdit = false;
//   @Output() saved = new EventEmitter<void>();

//   form!: FormGroup;
//   isLoading = false;
//   users: any[] = [];

//   unitOptions: any[] = [];
//   zoneOptions: any[] = [];
//   machineOptions: any[] = [];
//   operatorOptions: any[] = [];

//   issueTypes = [
//     { label: 'Production', value: 'Production' },
//     { label: 'Mechanical', value: 'Mechanical' },
//     { label: 'Electrical', value: 'Electrical' }
//   ];

//   shifts = [
//     { label: 'Day', value: 'Day' },
//     { label: 'Night', value: 'Night' }
//   ];

//   constructor(
//     private fb: FormBuilder,
//     private http: HttpClient,
//     private messageService: MessageService,
//     private confirmationService: ConfirmationService
//   ) {}

//   ngOnInit(): void {
//     this.buildForm();
//     this.setupListeners();
//     this.loadUnits();
//     this.loadUsersTechnician();
//   }

//   ngOnChanges(changes: SimpleChanges): void {
//     this.isUpdateMode = this.isEdit;
//   this.isdisabled = false
//     if (!this.form) return;
    
//     // Handle Edit
//     if (this.data && this.isUpdateMode && changes['data']) {
//       this.populateEdit();
    
//     }

//     // Handle Create
//     if (!this.isUpdateMode && changes['isEdit']) {
//       this.resetForm();
//     }
//   }

//   buildForm() {
//     const now = new Date();
//     now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
//     const defaultDate = now.toISOString().slice(0,16);

//     this.form = this.fb.group({
//       unitId: [null, Validators.required],
//       zoneId: [null, Validators.required],
//       machineId: [null, Validators.required], // FIXED: Renamed to machineId (lowercase) to match API
//       operatorId: [null, Validators.required],
//       shift: [null, Validators.required],
//       issueType: [null, Validators.required],
//       issueDate: [defaultDate, Validators.required],
//       issueDescription: ['', Validators.required],
//       techassignedid: [null, Validators.required]
//     });
//   }

//   setupListeners() {
//     this.form.get('unitId')?.valueChanges.subscribe((id) => {
//       if (this.isPopulating) return;
//       this.zoneOptions = []; this.machineOptions = []; this.operatorOptions = [];
//       this.form.patchValue({ zoneId: null, machineId: null, operatorId: null }); // FIXED: using machineId
//       if (id) this.loadZones(id);
//     });

//     this.form.get('zoneId')?.valueChanges.subscribe((id) => {
//       if (this.isPopulating) return;
//       this.machineOptions = []; this.operatorOptions = [];
//       this.form.patchValue({ machineId: null, operatorId: null }); // FIXED: using machineId
//       if (id) this.loadMachinesOperators(id);
//     });
//   }

//   loadZones(id: number) {
//     this.http.get(`${this.apiUrl}/api/v1/zone/by-unit/${id}`).subscribe((res: any) => {
//       this.zoneOptions = res.map((z: any) => ({ label: z.zoneName, value: z.zoneId }));
//     });
//   }

//   loadMachinesOperators(id: number) {
//     this.http.get(`${this.apiUrl}/api/v1/dropdown/machine-operator/by-zone/${id}`).subscribe((res: any) => {
//       // Ensure we map 'id' to 'value' exactly as API returns it
//       this.machineOptions = res.machines.map((m: any) => ({ label: m.text, value: m.id }));
//       this.operatorOptions = res.operators.map((o: any) => ({ label: o.text, value: o.id }));
//     });
//   }

//   loadUnits() {
//     console.log("units")
//     this.http.get(`${this.apiUrl}/api/v1/unit/active`).subscribe((res: any) => {
//       this.unitOptions = res.map((u: any) => ({ label: u.unitName, value: u.unitId }));
//     });
//   }




// loadUsersTechnician() {
//   this.http.get<any>(`${this.apiUrl}/api/v1/MachineComplain/unitzoneuser`)
//     .subscribe({
//       next: (res) => {
//         console.log("raw users", res?.data);

//         this.users = (res?.data || []).map((u: any) => ({
//           label: `${u.fullName} (${u.userCode})`,
//           value: u.id
//         }));
//       },
//       error: (err) => {
//         console.error("Error fetching user list:", err);
//         this.messageService.add({
//           severity: 'error',
//           summary: 'Error',
//           detail: 'Failed to load users.'
//         });
//       }
//     });
// }



//   populateEdit() {
//     const d = this.data;
//     console.log("edited complain data",d)
//     this.isPopulating = true;
//     this.isdisabled = d.status === 'Completed' || d.status === 'InProgress';
//     // 1. Load Dropdowns first
//     this.http.get(`${this.apiUrl}/api/v1/zone/by-unit/${d.unitId}`).subscribe((zones: any) => {
//       this.zoneOptions = zones.map((z: any) => ({ label: z.zoneName, value: z.zoneId }));

//       this.http.get(`${this.apiUrl}/api/v1/dropdown/machine-operator/by-zone/${d.zoneId}`).subscribe((res: any) => {
//           console.log("edit data",res)
//         // 2. Prepare Options
//         this.machineOptions = res.machines.map((m: any) => ({ label: m.text, value: m.id }));
//         this.operatorOptions = res.operators.map((o: any) => ({ label: o.text, value: o.id }));

//         // 3. Prepare Date
//         let dateVal = '';
//         if(d.issueDate) {
//            const dt = new Date(d.issueDate);
//            dt.setMinutes(dt.getMinutes() - dt.getTimezoneOffset());
//            dateVal = dt.toISOString().slice(0,16);
//         }

//         // 4. Patch Values (Matching Property Names Exactly)
//         this.form.patchValue({
//           unitId: d.unitId,
//           zoneId: d.zoneId,
//           machineId: d.machineId,   // FIXED: Using machineId from your API data
//           operatorId: d.operatorId,
//           shift: d.shift,
//           issueType: d.issueType,
//           issueDescription: d.issueDescription,
//           issueDate: dateVal,
//           techassignedid: d.techAssignedId
//         });

//         this.isPopulating = false;
//       });
//     });
//   }

//   save() {
//     if (this.form.invalid) return this.messageService.add({ severity: 'warn', summary: 'Warning', detail: 'Fill all fields' });
//     this.isLoading = true;
//     const val = this.form.value;

//     const payload = { ...val, isActive: true, status: this.isEdit ? (this.data?.status || 'Waiting') : 'Waiting', userId: this.user?.guid };

//     console.log("payload data",payload)
//     const req = this.isEdit 
//       ? this.http.put(`${this.apiUrl}/api/v1/MachineComplain/${this.data.compId}`, payload)
//       : this.http.post(`${this.apiUrl}/api/v1/MachineComplain`, payload);

//     req.subscribe({
//       next: () => { this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Saved' }); this.saved.emit(); this.isLoading = false; },
//       error: () => { this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed' }); this.isLoading = false; }
//     });
//   }

//   resetForm() {
//     const now = new Date();
//     now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
//     this.form.reset({ issueDate: now.toISOString().slice(0,16) });
//     this.zoneOptions = []; this.machineOptions = []; this.operatorOptions = [];
//     this.isEdit = false;
// this.data = null;
//   }
// }













import {
  Component, EventEmitter, Input, Output, OnInit, OnChanges,
  SimpleChanges, inject
} from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

// PrimeNG
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { FormsModule } from '@angular/forms';
import { ConfirmDialog } from 'primeng/confirmdialog';

import { environment } from 'src/environments/environment';
import { UserStore } from '@/pages/auth/AuthGurd/userinfo/user.service';
import { Fieldset } from "primeng/fieldset";

@Component({
  selector: 'app-machine-complain-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ButtonModule,
    SelectModule,
    TextareaModule,
    ToastModule,
    ConfirmDialog,
    
],
  providers: [ConfirmationService],
  templateUrl: './machine-complain-form.html',
  styleUrls: ['./machine-complain-form.scss']
})
export class MachineComplainForm implements OnInit, OnChanges {

  /* ===================== BASICS ===================== */
  apiUrl = environment.productionApiUrl;
  userStore = inject(UserStore);
  user = this.userStore?.user()?.user;

  @Input() data: any = null;
  @Input() isEdit = false;
  @Output() saved = new EventEmitter<void>();

  form!: FormGroup;
  isLoading = false;
  isUpdateMode = false;
  isPopulating = false;
  isdisabled = false;

  /* ===================== DROPDOWNS ===================== */
  unitOptions: any[] = [];
  zoneOptions: any[] = [];
  machineOptions: any[] = [];
  operatorOptions: any[] = [];
  users: any[] = []; // technicians

  issueTypes = [
    { label: 'Production', value: 'Production' },
    { label: 'Mechanical', value: 'Mechanical' },
    { label: 'Electrical', value: 'Electrical' }
  ];

  shifts = [
    { label: 'Day', value: 'Day' },
    { label: 'Night', value: 'Night' }
  ];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private messageService: MessageService
  ) {}

  /* ===================== LIFECYCLE ===================== */

  ngOnInit(): void {
    this.buildForm();
    this.setupListeners();
    this.loadUnits();
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.isUpdateMode = this.isEdit;
    console.log("machinecomplaindataassa",this.data)
    if (!this.form) return;

    if (this.data && this.isUpdateMode && changes['data']) {
      this.populateEdit();
    }

    if (!this.isUpdateMode && changes['isEdit']) {
      this.resetForm();
    }
  }

  /* ===================== FORM ===================== */

  buildForm() {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());

    this.form = this.fb.group({
      unitId: [null, Validators.required],
      zoneId: [null, Validators.required],
      machineId: [null, Validators.required],
      shift: [null, Validators.required],
      issueType: [null, Validators.required],
      issueDate: [now.toISOString().slice(0, 16), Validators.required],
      issueDescription: ['', Validators.required],
      techassignedid: [null, Validators.required],
      operatorName: [null, Validators.required],
    });
  }

  /* ===================== LISTENERS ===================== */

setupListeners() {

  // ================= UNIT CHANGE =================
  this.form.get('unitId')?.valueChanges.subscribe((unitId) => {
    if (this.isPopulating) return;

    // reset everything below unit
    this.zoneOptions = [];
    this.machineOptions = [];
    this.operatorOptions = [];
    this.users = [];

    this.form.patchValue({
      zoneId: null,
      machineId: null,
      techassignedid: null
    });

    if (unitId) {
      this.loadZones(unitId); // ✅ THIS loads zones
    }
  });

  // ================= ZONE CHANGE =================
  this.form.get('zoneId')?.valueChanges.subscribe((zoneId) => {
    if (this.isPopulating) return;

    this.machineOptions = [];
    this.operatorOptions = [];
    this.users = [];

    this.form.patchValue({
      machineId: null,
      techassignedid: null
    });

    const unitId = this.form.get('unitId')?.value;

    if (unitId && zoneId) {
      this.loadMachinesOperators(zoneId); // ✅ machines only
      this.loadUsersByType('OPERATOR');   // ✅ operators
      this.loadUsersByType('TECHNICIAN'); // ✅ technicians
    }
  });
}


  /* ===================== LOADERS ===================== */

  loadUnits() {
    this.http.get<any[]>(`${this.apiUrl}/api/v1/unit/active`)
      .subscribe(res => {
        this.unitOptions = res.map(u => ({
          label: u.unitName,
          value: u.unitId
        }));
      });
  }

  loadZones(unitId: number) {
    this.http.get<any[]>(`${this.apiUrl}/api/v1/zone/by-unit/${unitId}`)
      .subscribe(res => {
        this.zoneOptions = res.map(z => ({
          label: z.zoneName,
          value: z.zoneId
        }));
      });
  }

  loadMachinesOperators(zoneId: number) {
    this.http.get<any>(`${this.apiUrl}/api/v1/dropdown/machine-operator/by-zone/${zoneId}`)
      .subscribe(res => {
        this.machineOptions = res.machines.map((m: any) => ({
          label: m.text,
          value: m.id
        }));
        // this.operatorOptions = res.operators.map((o: any) => ({
        //   label: o.text,
        //   value: o.id
        // }));
      });
  }

  loadUsersByType(type: 'OPERATOR' | 'TECHNICIAN') {
    const unitId = this.form.get('unitId')?.value;
    const zoneId = this.form.get('zoneId')?.value;
    if (!unitId || !zoneId) return;

    const params = { unitId, zoneId, type };

    this.http.get<any>(`${this.apiUrl}/api/v1/MachineComplain/unitzoneuser`, { params })
      .subscribe(res => {
        const list = (res?.data || []).map((u: any) => ({
        label: `${u.fullName} (${u.userCode})`,
        value: u.id
      }));

      if (type === 'OPERATOR') {
        this.operatorOptions = list;
      } else {
        this.users = list; // technicians
      }
    });
  }

  /* ===================== EDIT ===================== */

  populateEdit() {
    const d = this.data;
    this.isPopulating = true;
    this.isdisabled = ['Completed', 'InProgress'].includes(d.status);

    this.loadZones(d.unitId);

    this.http.get<any>(`${this.apiUrl}/api/v1/dropdown/machine-operator/by-zone/${d.zoneId}`)
      .subscribe(res => {
        this.machineOptions = res.machines.map((m: any) => ({ label: m.text, value: m.id }));
        // this.operatorOptions = res.operators.map((o: any) => ({ label: o.text, value: o.id }));

        const dt = new Date(d.issueDate);
        dt.setMinutes(dt.getMinutes() - dt.getTimezoneOffset());

        this.form.patchValue({
          unitId: d.unitId,
          zoneId: d.zoneId,
          machineId: d.machineId,
          operatorId: 1,
          operatorName: d.operatorName,
          shift: d.shift,
          issueType: d.issueType,
          issueDescription: d.issueDescription,
          issueDate: dt.toISOString().slice(0, 16),
          techassignedid: d.techAssignedId,
        });

        this.loadUsersByType('TECHNICIAN');
        this.loadUsersByType('OPERATOR'); 
        this.isPopulating = false;
      });
  }

  /* ===================== SAVE ===================== */

  save() {
    if (this.form.invalid) {
      this.messageService.add({ severity: 'warn', summary: 'Warning', detail: 'Fill all fields' });
      return;
    }

    const payload = {
      ...this.form.value,
      status: this.isEdit ? this.data?.status || 'Waiting' : 'Waiting',
      userId: this.user?.guid
    };

    const req = this.isEdit
      ? this.http.put(`${this.apiUrl}/api/v1/MachineComplain/${this.data.compId}`, payload)
      : this.http.post(`${this.apiUrl}/api/v1/MachineComplain`, payload);

    req.subscribe(() => {
      this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Saved' });
      this.saved.emit();
    });
  }

  /* ===================== RESETS ===================== */

  resetAfterUnit() {
    this.zoneOptions = [];
    this.machineOptions = [];
    this.operatorOptions = [];
    this.users = [];

    this.form.patchValue({
      zoneId: null,
      machineId: null,
      operatorId: null,
      techassignedid: null
    });
  }

  resetAfterZone() {
    this.machineOptions = [];
    this.operatorOptions = [];
    this.users = [];

    this.form.patchValue({
      machineId: null,
      operatorId: null,
      techassignedid: null
    });
  }

  resetForm() {
    this.form.reset();
    this.resetAfterUnit();
    this.isEdit = false;
    this.data = null;
  }
}
