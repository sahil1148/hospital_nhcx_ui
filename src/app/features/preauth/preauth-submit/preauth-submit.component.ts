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

import { PreAuthService } from '../../../core/services/preauth.service';
import { PreAuth } from '../../../core/models/preauth.model';

@Component({
  selector: 'app-preauth-submit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './preauth-submit.component.html'
})
export class PreAuthSubmitComponent {

  loading = false;
  result: PreAuth | null = null;

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private preAuthService: PreAuthService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      patientId: [null, Validators.required],
      hospitalId: [1, Validators.required],
      diagnosisCode: ['', Validators.required],
      diagnosisDescription: ['', Validators.required],
      procedureCode: ['', Validators.required],
      procedureDescription: ['', Validators.required],
      estimatedAmount: [null, Validators.required]
    });
  }

  submit() {
    if (this.form.invalid) return;

    this.loading = true;

    this.preAuthService.submit(this.form.value as any).subscribe({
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
