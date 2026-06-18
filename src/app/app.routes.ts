// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component')
        .then(m => m.LoginComponent)
  },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'policy', pathMatch: 'full' },
      {
        path: 'policy',
        loadComponent: () =>
          import('./features/policy/policy-verify/policy-verify.component')
            .then(m => m.PolicyVerifyComponent)
      },
      {
        path: 'preauth',
        loadComponent: () =>
          import('./features/preauth/preauth-submit/preauth-submit.component')
            .then(m => m.PreAuthSubmitComponent)
      },
//       {
//         path: 'query',
//         loadComponent: () =>
//           import('./features/query/query-respond/query-respond.component')
//             .then(m => m.QueryRespondComponent)
//       },
      {
        path: 'claim',
        loadComponent: () =>
          import('./features/claim/claim-submit/claim-submit.component')
            .then(m => m.ClaimSubmitComponent)
      },
      {
        path: 'settlement',
        loadComponent: () =>
          import('./features/settlement/settlement-process/settlement-process.component')
            .then(m => m.SettlementProcessComponent)
      }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
