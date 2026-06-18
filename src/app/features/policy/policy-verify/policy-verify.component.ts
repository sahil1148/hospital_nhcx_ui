import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup
} from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { PolicyService } from '../../../core/services/policy.service';

@Component({
  selector: 'app-policy-verify',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './policy-verify.component.html'
})
export class PolicyVerifyComponent {

  loading = false;
  result: any = null;

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private policyService: PolicyService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      inputMode: ['MANUAL_ENTRY', Validators.required],
      abhaNumber: [''],
      policyNumber: [''],
      memberId: [''],
      insurerCode: [''],
      insurerName: [''],
      hospitalId: [1, Validators.required]
    });
  }

  get mode() {
    return this.form.get('inputMode')?.value;
  }

  submit() {
    this.loading = true;

    this.policyService.verify(this.form.value).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
}
