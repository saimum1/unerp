// import { Component, OnInit, Input, SimpleChanges, Output, EventEmitter, inject } from '@angular/core';
// import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { InputTextModule } from 'primeng/inputtext';
// import { InputNumberModule } from 'primeng/inputnumber';
// import { TextareaModule } from 'primeng/textarea';
// import { ButtonModule } from 'primeng/button';
// import { SelectModule } from 'primeng/select';
// import { ToastModule } from 'primeng/toast';
// import { MessageService } from 'primeng/api';
// import { DialogModule } from 'primeng/dialog';
// import { HttpClient } from '@angular/common/http';
// import { environment } from 'src/environments/environment.prod';
// import { UserStore } from '@/pages/auth/AuthGurd/userinfo/user.service';





// export interface RepairInfoDTO {
//   compId: number;
//   damagePart: string;
//   problemDescription: string;
//   availableInHouse: boolean;
//   repairableInHouse: boolean;
//   purchaseNew: boolean;
//   partsPriority: string;
//   rootCause?: string;
//   userId?: number;
//   spareParts: {
//     partId: number;
//     qty: number;
//   }[];
// }





// @Component({
//   selector: 'app-sp-form',
//   standalone: true,
//   imports: [
//     CommonModule,
//     ReactiveFormsModule,
//     FormsModule,
//     InputTextModule,
//     InputNumberModule,
//     TextareaModule,
//     ButtonModule,
//     SelectModule,
//     ToastModule,
//     DialogModule
//   ],
//   providers: [],
//   templateUrl: './sp-form.html',
//   styleUrls: ['./sp-form.scss']
// })



// export class SpForm implements OnInit {
//   SpForm!: FormGroup;
//   @Input() machine: any = null;
//   @Input() selecteditem: any = null;
// @Output() saved = new EventEmitter<void>();

//   private api  = environment.productionApiUrl;

//   yesNoOptions = [
//     { label: 'Yes', value: true },
//     { label: 'No', value: false }
//   ];
//   damageReasons = [
//     { label: 'Incident', value: 'Incident' },
//     { label: 'Occurrence', value: 'Occurrence' }
//   ];
//   spareParts: any[] = [ ];


//   unitDisplay = '';
//   machineDisplay = '';
//   unitId: number | null = null;
//   machineId: number | null = null;

//     userStore = inject(UserStore);
//      public user =this.userStore?.user()?.user

//   constructor(private fb: FormBuilder, private toast: MessageService, private http: HttpClient) {}

//   ngOnInit() {
//     this.initForm();
//     this.loadSpareParts();
//     // Optional: bind selected item if already set on init
//     if (this.selecteditem) {
//       this.bindSelectedItem(this.selecteditem);
//     }
//   }

//   ngOnChanges(changes: SimpleChanges) {
//     if (changes['selecteditem'] && this.selecteditem) {
//       console.log("selectedrepairitem",this.selecteditem)
//       // ✅ Ensure form exists before patching
//       if (!this.SpForm) {
//         this.initForm();
//       }
//       this.bindSelectedItem(this.selecteditem);
//     }
//   }

//   private initForm() {
//     this.SpForm = this.fb.group({
//       damagePart: [null, Validators.required],
//       problemDescription: [null, Validators.required],
//       availableInHouse: [null, Validators.required],
//       repairableInHouse: [null, Validators.required],
//       purchaseNew: [null, Validators.required],
//       partsPriority: [null, Validators.required],
//       rootCause: [null],
//       spareParts: this.fb.array([this.createSparePart()])
//     });
//   }

//   private bindSelectedItem(item: any) {
//     // Display-only fields
//     this.unitDisplay = item.unit ?? '';
//     this.machineDisplay = item.machineId ?? '';

//     // Patch only form-related fields
//     this.SpForm.patchValue({
//       problemDescription: item.issueDescription ?? null,
//       rootCause: item.issueType ?? null
//     });

//     // Reset spare parts
//     this.sparePartsArray.clear();
//     this.addSparePart();
//   }



//   private loadSpareParts() {
//   this.http.get<any[]>(this.api + '/api/v1/spareparts')
//     .subscribe({
//       next: (data) => {
//          console.log('Spare parts loaded', data);
//         // Map to dropdown format: { label, value }
//         this.spareParts = data.map(sp => ({
//           label: sp.parts,
//           value: sp.partId
//         }));
       
//       },
//       error: (err) => {
//         console.error('Failed to load spare parts', err);
//         this.toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to load spare parts', life: 3000 });
//       }
//     });
// }

//   createSparePart(): FormGroup {
//     return this.fb.group({
//       partId: [null, Validators.required],
//       qty: [1, [Validators.required, Validators.min(1)]]
//     });
//   }

//   get sparePartsArray(): FormArray {
//     return this.SpForm.get('spareParts') as FormArray;
//   }

//   addSparePart() {
//     this.sparePartsArray.push(this.createSparePart());
//   }

//   removeSparePart(index: number) {
//     this.sparePartsArray.removeAt(index);
//   }

// save() {
//   if (this.SpForm.invalid) {
//     this.toast.add({
//       severity: 'info',
//       summary: 'Validation',
//       detail: 'Please fill all required fields',
//       life: 3000
//     });
//     return;
//   }

//   // Prepare payload
//   const payload: RepairInfoDTO = {
//     compId: this.selecteditem?.compId ?? 0, // use selected item compId
//     damagePart: this.SpForm.value.damagePart,
//     problemDescription: this.SpForm.value.problemDescription,
//     availableInHouse: this.SpForm.value.availableInHouse,
//     repairableInHouse: this.SpForm.value.repairableInHouse,
//     purchaseNew: this.SpForm.value.purchaseNew,
//     partsPriority: this.SpForm.value.partsPriority  ?? "",
//     rootCause: this.SpForm.value.rootCause,
//     userId: this.user?.id,

//     spareParts: this.SpForm.value.spareParts.map((sp: any) => ({
//       partId: sp.partId,
//       qty: sp.qty
//     }))
//   };
// console.log("payload of spareparts",payload)
//   // Call API
//   this.http.post(this.api + '/api/v1/spareparts', payload)
//     .subscribe({
//       next: (res) => {
//         console.log('Saved successfully', res);
//         this.toast.add({
//           severity: 'success',
//           summary: 'Saved',
//           detail: 'Repair info saved successfully',
//           life: 3000
//         });
//         this.saved.emit(); // Notify parent component
//       },
//       error: (err) => {
//         console.error('Failed to save', err);
//         this.toast.add({
//           severity: 'error',
//           summary: 'Error',
//           detail: 'Failed to save repair info',
//           life: 3000
//         });
//       }
//     });
// }


//   clear() {
//     this.SpForm.reset();
//     this.sparePartsArray.clear();
//     this.addSparePart();
//     this.toast.add({ severity: 'info', summary: 'Cleared', detail: 'Form reset', life: 3000 });
//   }
// }
















import { Component, OnInit, Input, SimpleChanges, Output, EventEmitter, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { DialogModule } from 'primeng/dialog';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment.prod';
import { UserStore } from '@/pages/auth/AuthGurd/userinfo/user.service';





export interface RepairInfoDTO {
  compId: number;
  damagePart: string;
  problemDescription: string;
  availableInHouse: boolean;
  repairableInHouse: boolean;
  purchaseNew: boolean;
  partsPriority: string;
  rootCause?: string;
  userId?: number;
  spareParts: {
    partId: number;
    qty: number;
  }[];
}





@Component({
  selector: 'app-sp-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    InputTextModule,
    InputNumberModule,
    TextareaModule,
    ButtonModule,
    SelectModule,
    ToastModule,
    DialogModule
  ],
  providers: [],
  templateUrl: './sp-form.html',
  styleUrls: ['./sp-form.scss']
})



export class SpForm implements OnInit {
  SpForm!: FormGroup;
  @Input() machine: any = null;
  @Input() selecteditem: any = null;
  @Input() updatemode: boolean = false;

@Output() saved = new EventEmitter<void>();

  private api  = environment.productionApiUrl;

  yesNoOptions = [
    { label: 'Yes', value: true },
    { label: 'No', value: false }
  ];
  damageReasons = [
    { label: 'Incident', value: 'Incident' },
    { label: 'Occurrence', value: 'Occurrence' }
  ];
  spareParts: any[] = [ ];


  unitDisplay = '';
  machineDisplay = '';
  unitId: number | null = null;
  machineId: number | null = null;

    userStore = inject(UserStore);
     public user =this.userStore?.user()?.user

  constructor(private fb: FormBuilder, private toast: MessageService, private http: HttpClient) {}

  ngOnInit() {
    this.initForm();
    this.loadSpareParts();
    // Optional: bind selected item if already set on init
    if (this.selecteditem) {
      this.bindSelectedItem(this.selecteditem);
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selecteditem'] && this.selecteditem) {
      console.log("selectedrepairitem",this.updatemode)
      // ✅ Ensure form exists before patching
      if (!this.SpForm) {
        this.initForm();
      }
      this.bindSelectedItem(this.selecteditem);
    }
  }

  private initForm() {
    this.SpForm = this.fb.group({
      damagePart: [null, Validators.required],
      problemDescription: [null, Validators.required],
      availableInHouse: [null, Validators.required],
      repairableInHouse: [null, Validators.required],
      purchaseNew: [null, Validators.required],
      partsPriority: [null, Validators.required],
      rootCause: [null],
      spareParts: this.fb.array([this.createSparePart()])
    });
  }

  // private bindSelectedItem(item: any) {
  //   console.log("selecteditemrepair",item)
  //   // Display-only fields
  //   this.unitDisplay = item.unit ?? '';
  //   this.machineDisplay = item.machineId ?? '';

  //   // Patch only form-related fields
  //   this.SpForm.patchValue({
  //     problemDescription: item.issueDescription ?? null,
  //     rootCause: item.issueType ?? null
  //   });

  //   // Reset spare parts
  //   this.sparePartsArray.clear();
  //   this.addSparePart();
  // }
private bindSelectedItem(item: any) {
  if (!item) return;

  console.log("Editing repair item:", item);

  this.unitDisplay = item.unit ?? '';
  this.machineDisplay = item.machineId ?? '';

  this.SpForm.patchValue({
    damagePart: item.damagePart ?? null,
    problemDescription: item.problemDescription ?? null,
    availableInHouse: item.availableInHouse ?? null,
    repairableInHouse: item.repairableInHouse ?? null,
    purchaseNew: item.purchaseNew ?? null,
    partsPriority: item.partsPriority ?? null,
    rootCause: item.rootCause ?? null
  });

  // Reset spare parts array
  this.sparePartsArray.clear();

  // Patch existing spare parts if any
  if (item.spareParts && item.spareParts.length > 0) {
    item.spareParts.forEach((sp: any) => {
      this.sparePartsArray.push(this.fb.group({
        partId: [sp.partId, Validators.required],
        qty: [sp.qty, [Validators.required, Validators.min(1)]]
      }));
    });
  } else {
    this.addSparePart(); // at least one row
  }
}



  private loadSpareParts() {
  this.http.get<any[]>(this.api + '/api/v1/spareparts')
    .subscribe({
      next: (data) => {
         console.log('Spare parts loaded', data);
        // Map to dropdown format: { label, value }
        this.spareParts = data.map(sp => ({
          label: sp.parts,
          value: sp.partId
        }));
       
      },
      error: (err) => {
        console.error('Failed to load spare parts', err);
        this.toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to load spare parts', life: 3000 });
      }
    });
}

  createSparePart(): FormGroup {
    return this.fb.group({
      partId: [null, Validators.required],
      qty: [1, [Validators.required, Validators.min(1)]]
    });
  }

  get sparePartsArray(): FormArray {
    return this.SpForm.get('spareParts') as FormArray;
  }

  addSparePart() {
    this.sparePartsArray.push(this.createSparePart());
  }

  removeSparePart(index: number) {
    this.sparePartsArray.removeAt(index);
  }

save() {
  if (this.SpForm.invalid) {
    this.toast.add({
      severity: 'info',
      summary: 'Validation',
      detail: 'Please fill all required fields',
      life: 3000
    });
    return;
  }

  // Prepare payload
  const payload: RepairInfoDTO = {
    compId: this.selecteditem?.compId ?? 0, // use selected item compId
    damagePart: this.SpForm.value.damagePart,
    problemDescription: this.SpForm.value.problemDescription,
    availableInHouse: this.SpForm.value.availableInHouse,
    repairableInHouse: this.SpForm.value.repairableInHouse,
    purchaseNew: this.SpForm.value.purchaseNew,
    partsPriority: this.SpForm.value.partsPriority  ?? "",
    rootCause: this.SpForm.value.rootCause,
    userId: this.user?.id,

    spareParts: this.SpForm.value.spareParts.map((sp: any) => ({
      partId: sp.partId,
      qty: sp.qty
    }))
  };
console.log("payload of spareparts",payload)
  // Call API
  // this.http.post(this.api + '/api/v1/spareparts', payload)
   const request$ = this.selecteditem?.repairId
    ? this.http.put(`${this.api}/api/v1/spareparts/${this.selecteditem.repairId}`, payload)  // UPDATE
    : this.http.post(`${this.api}/api/v1/spareparts`, payload);                             // CREATE

    request$.subscribe({
      next: (res) => {
        console.log('Saved successfully', res);
        this.toast.add({
          severity: 'success',
          summary: 'Saved',
          detail: 'Repair info' + (this.selecteditem?.repairId ? ' updated' : ' saved') + '  successfully',
          life: 3000
        });
        this.saved.emit(); // Notify parent component
      },
      error: (err) => {
        console.error('Failed to save', err);
        this.toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to ' + (this.selecteditem?.repairId ? 'update' : 'save') + '  repair info',
          life: 3000
        });
      }
    });
}


  clear() {
    this.SpForm.reset();
    this.sparePartsArray.clear();
    this.addSparePart();
    this.toast.add({ severity: 'info', summary: 'Cleared', detail: 'Form reset', life: 3000 });
  }
}
