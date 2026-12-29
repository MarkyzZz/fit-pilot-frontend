import { Routes } from '@angular/router';
import { noAuthGuard, unverifiedGuard } from '@app/guards';

export const AuthenticationRoutes: Routes = [
    {
        path: '',
        children: [
            {
                path: 'login',
                canActivate: [noAuthGuard],
                loadComponent: () =>
                    import('@app/pages/authentication/login/login.component').then((m) => m.LoginComponent),
            },
            {
                path: 'register',
                canActivate: [noAuthGuard],
                loadComponent: () =>
                    import('@app/pages/authentication/register/register.component').then((m) => m.RegisterComponent),
            },
            {
                path: 'verify-email/:id/:hash',
                canActivate: [noAuthGuard, unverifiedGuard],
                loadComponent: () =>
                    import('@app/pages/authentication/email-verification/email-verification.component').then(
                        (m) => m.EmailVerificationComponent,
                    ),
            },
            {
                path: 'verify-email-notice',
                canActivate: [unverifiedGuard],
                loadComponent: () =>
                    import(
                        '@app/pages/authentication/email-verification-notice/email-verification-notice.component'
                    ).then((m) => m.EmailVerificationNoticeComponent),
            },
        ],
    },
];
