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

import { SettlementService } from '../../../core/services/settlement.service';
import { Settlement } from '../../../core/models/settlement.model';

@Component({
  selector: 'app-settlement-process',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './settlement-process.component.html'
})
export class SettlementProcessComponent {

  loading = false;
  result: Settlement | null = null;

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private settlementService: SettlementService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      claimId: [null, Validators.required],
      utrNumber: ['', Validators.required],
      paymentDate: ['', Validators.required],
      paymentMode: ['NEFT', Validators.required],
      settledAmount: [null, Validators.required],
      tdsDeducted: [null],
      disallowedAmount: [null],
      disallowanceReason: ['']
    });
  }

  submit() {
    if (this.form.invalid) return;

    this.loading = true;

    this.settlementService.process(this.form.value as any).subscribe({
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
