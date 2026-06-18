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
import { MatButtonModule } from '@angular/material/button';

import { ClaimService } from '../../../core/services/claim.service';
import { Claim } from '../../../core/models/claim.model';

@Component({
  selector: 'app-claim-submit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './claim-submit.component.html'
})
export class ClaimSubmitComponent {

  loading = false;
  result: Claim | null = null;

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private claimService: ClaimService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      patientId: [null, Validators.required],
      hospitalId: [1, Validators.required],
      preAuthId: [null],
      totalBilledAmount: [null, Validators.required],
      tdsAmount: [null],
      diagnosisCode: [''],
      procedureCode: ['']
    });
  }

  submit() {
    if (this.form.invalid) return;

    this.loading = true;

    this.claimService.submit(this.form.value as any).subscribe({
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
