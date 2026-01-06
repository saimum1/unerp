import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'breakdown-create',
  standalone: true,
  templateUrl: './breakdown-create.html',
  styleUrl: './breakdown-create.css',
  imports: [CommonModule, ReactiveFormsModule]
})
export class BreakdownCreateComponent {

  form: FormGroup;

  // ADD THESE ARRAYS (your errors show they were missing)
  units = ['AKL', 'AK2', 'AK3'];
  zones = ['Zone 1', 'Zone 2', 'Zone 3'];
  issueTypes = ['Electrical', 'Mechanical', 'Quality'];
  machines = ['Machine 1', 'Machine 2', 'Machine 3'];
  shifts = ['1st Shift', '2nd Shift', '3rd Shift'];
  operators = ['Operator A', 'Operator B', 'Operator C'];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      unit: [''],
      zone: [''],
      issueType: [''],
      machine: [''],
      shift: [''],
      operator: ['']
    });
  }

  onSubmit() {
    console.log(this.form.value);
  }

  // ADD MISSING METHOD
  onClose() {
    console.log('Closed');
  }
}
