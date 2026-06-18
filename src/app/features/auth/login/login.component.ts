// src/app/features/auth/login/login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,
            MatCardModule, MatFormFieldModule,
            MatInputModule, MatButtonModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  form!: FormGroup;
  error = '';


  constructor(  private fb: FormBuilder,
                  private auth: AuthService,
                  private router: Router) {}

  ngOnInit() {
    this.form = this.fb.group({
      email: [''],
      password: ['']
    });
  }


  submit() {
    if (this.form.invalid) return;
    this.auth.login(this.form.value as any).subscribe({
      next: () => this.router.navigate(['/']),
      error: () => this.error = 'Invalid email or password'
    });
  }
}
